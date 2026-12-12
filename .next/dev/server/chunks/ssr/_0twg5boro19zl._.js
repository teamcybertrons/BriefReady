module.exports=[(()=>{"use strict";return["[project]/components/OpeningIntro.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "OpeningIntro",
    ()=>OpeningIntro
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.js [app-ssr] (ecmascript) <export default as Layers3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dia$2d$text$2d$reveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/dia-text-reveal.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function OpeningIntro({ children }) {
    const [showing, setShowing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [ready, setReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const finish = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>setShowing(false), []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (ready) return;
        try {
            document.documentElement.dataset.theme = localStorage.getItem("briefready-dashboard-theme") === "dark" ? "dark" : "light";
        } catch  {}
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setReady(true);
            return;
        }
        const fallback = window.setTimeout(finish, 2400);
        function skip(event) {
            if (event.key === "Escape") finish();
        }
        window.addEventListener("keydown", skip);
        return ()=>{
            window.clearTimeout(fallback);
            window.removeEventListener("keydown", skip);
        };
    }, [
        finish,
        ready
    ]);
    if (ready) return children;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        onExitComplete: ()=>setReady(true),
        children: showing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
            className: "opening-intro",
            role: "status",
            "aria-label": "Opening BriefReady",
            exit: {
                opacity: 0
            },
            transition: {
                duration: .26,
                ease: "easeInOut"
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "opening-intro-content",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "opening-intro-mark",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers3$3e$__["Layers3"], {}, void 0, false, {
                            fileName: "[project]/components/OpeningIntro.tsx",
                            lineNumber: 47,
                            columnNumber: 49
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/OpeningIntro.tsx",
                        lineNumber: 47,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "opening-intro-wordmark",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dia$2d$text$2d$reveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DiaTextReveal"], {
                            text: "BriefReady",
                            onComplete: finish
                        }, void 0, false, {
                            fileName: "[project]/components/OpeningIntro.tsx",
                            lineNumber: 49,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/OpeningIntro.tsx",
                        lineNumber: 48,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Team Cybertrons"
                    }, void 0, false, {
                        fileName: "[project]/components/OpeningIntro.tsx",
                        lineNumber: 51,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/OpeningIntro.tsx",
                lineNumber: 46,
                columnNumber: 11
            }, this)
        }, "opening", false, {
            fileName: "[project]/components/OpeningIntro.tsx",
            lineNumber: 38,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/OpeningIntro.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
}),"[project]/components/Workspace.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Workspace
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$MotionConfig$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/MotionConfig/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$metaball$2d$loader$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/metaball-loader.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$blur$2d$fade$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/blur-fade.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$animated$2d$theme$2d$toggler$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/animated-theme-toggler.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$demo$2d$requests$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/demo-requests.json.[json].cjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/activity.js [app-ssr] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2d$to$2d$line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDownToLine$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-down-to-line.js [app-ssr] (ecmascript) <export default as ArrowDownToLine>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check-check.js [app-ssr] (ecmascript) <export default as CheckCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clipboard-list.js [app-ssr] (ecmascript) <export default as ClipboardList>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/copy.js [app-ssr] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$pen$2d$line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FilePenLine$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-pen-line.js [app-ssr] (ecmascript) <export default as FilePenLine>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSearch$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-search.js [app-ssr] (ecmascript) <export default as FileSearch>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-text.js [app-ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.js [app-ssr] (ecmascript) <export default as Layers3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$checks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ListChecks$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/list-checks.js [app-ssr] (ecmascript) <export default as ListChecks>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LoaderCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-ssr] (ecmascript) <export default as LoaderCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2d$keyhole$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LockKeyhole$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock-keyhole.js [app-ssr] (ecmascript) <export default as LockKeyhole>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquareText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/message-square-text.js [app-ssr] (ecmascript) <export default as MessageSquareText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$scan$2d$line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ScanLine$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/scan-line.js [app-ssr] (ecmascript) <export default as ScanLine>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shuffle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shuffle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shuffle.js [app-ssr] (ecmascript) <export default as Shuffle>");
"use client";
;
;
;
;
;
;
;
;
;
;
const states = [
    "Confirmed",
    "Unclear",
    "Missing"
];
const tabs = [
    {
        name: "Requirements",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSearch$3e$__["FileSearch"]
    },
    {
        name: "Project brief",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$pen$2d$line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FilePenLine$3e$__["FilePenLine"]
    },
    {
        name: "Checklist",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$checks$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ListChecks$3e$__["ListChecks"]
    },
    {
        name: "Questions",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquareText$3e$__["MessageSquareText"]
    }
];
const SESSION_KEY = "briefready-analysis-v1";
function Evidence({ item, result }) {
    if (!item.source) return null;
    const sources = [
        item.source,
        ...item.relatedSources ?? []
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
        className: "evidence",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                children: sources.length > 1 ? "View sources" : "View source"
            }, void 0, false, {
                fileName: "[project]/components/Workspace.tsx",
                lineNumber: 28,
                columnNumber: 40
            }, this),
            sources.map(({ document: doc, start, end })=>{
                const source = result.documents[doc];
                if (source === undefined) return null;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                            children: [
                                doc === "request" ? "Original request" : "Client clarification",
                                " · characters ",
                                start + 1,
                                "–",
                                end
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Workspace.tsx",
                            lineNumber: 31,
                            columnNumber: 45
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                start > 80 ? "…" : "",
                                source.slice(Math.max(0, start - 80), start),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("mark", {
                                    children: source.slice(start, end)
                                }, void 0, false, {
                                    fileName: "[project]/components/Workspace.tsx",
                                    lineNumber: 31,
                                    columnNumber: 224
                                }, this),
                                source.slice(end, end + 80),
                                end + 80 < source.length ? "…" : ""
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Workspace.tsx",
                            lineNumber: 31,
                            columnNumber: 156
                        }, this)
                    ]
                }, doc + ":" + start + ":" + end, true, {
                    fileName: "[project]/components/Workspace.tsx",
                    lineNumber: 31,
                    columnNumber: 12
                }, this);
            })
        ]
    }, void 0, true, {
        fileName: "[project]/components/Workspace.tsx",
        lineNumber: 28,
        columnNumber: 10
    }, this);
}
function GlassArt() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "glass-art",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: "0",
                height: "0",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("filter", {
                        id: "rim",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feTurbulence", {
                                type: "fractalNoise",
                                baseFrequency: ".013 .026",
                                numOctaves: "2",
                                result: "grain"
                            }, void 0, false, {
                                fileName: "[project]/components/Workspace.tsx",
                                lineNumber: 37,
                                columnNumber: 54
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feDisplacementMap", {
                                in: "SourceGraphic",
                                in2: "grain",
                                scale: "11",
                                xChannelSelector: "R",
                                yChannelSelector: "G"
                            }, void 0, false, {
                                fileName: "[project]/components/Workspace.tsx",
                                lineNumber: 37,
                                columnNumber: 145
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Workspace.tsx",
                        lineNumber: 37,
                        columnNumber: 37
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/Workspace.tsx",
                    lineNumber: 37,
                    columnNumber: 31
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Workspace.tsx",
                lineNumber: 37,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "halo"
            }, void 0, false, {
                fileName: "[project]/components/Workspace.tsx",
                lineNumber: 38,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sheet-stack",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                        fileName: "[project]/components/Workspace.tsx",
                        lineNumber: 38,
                        columnNumber: 57
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                        fileName: "[project]/components/Workspace.tsx",
                        lineNumber: 38,
                        columnNumber: 61
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                        fileName: "[project]/components/Workspace.tsx",
                        lineNumber: 38,
                        columnNumber: 65
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                fileName: "[project]/components/Workspace.tsx",
                                lineNumber: 38,
                                columnNumber: 72
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                fileName: "[project]/components/Workspace.tsx",
                                lineNumber: 38,
                                columnNumber: 79
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                fileName: "[project]/components/Workspace.tsx",
                                lineNumber: 38,
                                columnNumber: 86
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Workspace.tsx",
                        lineNumber: 38,
                        columnNumber: 69
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Workspace.tsx",
                lineNumber: 38,
                columnNumber: 28
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Workspace.tsx",
        lineNumber: 36,
        columnNumber: 10
    }, this);
}
function Workspace() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const reducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const showResults = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])() === "/results";
    const [hydrated, setHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const headingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [request, setRequest] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const demoCursor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [demoAnnouncement, setDemoAnnouncement] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [answers, setAnswers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [result, setResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [brief, setBrief] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [prior, setPrior] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [tab, setTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("Requirements");
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("All");
    const [drafts, setDrafts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [checked, setChecked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [notice, setNotice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [dark, setDark] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const active = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const sourceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const stale = !!result && request !== result.documents.request;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let useDark = false;
        try {
            const stored = localStorage.getItem("briefready-dashboard-theme");
            if (stored) useDark = stored === "dark";
        } catch  {}
        setDark(useDark);
        document.documentElement.dataset.theme = useDark ? "dark" : "light";
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        try {
            const raw = sessionStorage.getItem(SESSION_KEY);
            if (raw) {
                const saved = JSON.parse(raw);
                if (typeof saved.request === "string" && (!saved.result || saved.result.documents && Array.isArray(saved.result.findings))) {
                    setRequest(saved.request);
                    setResult(saved.result ?? null);
                    setAnswers(saved.answers ?? []);
                    setBrief(saved.brief ?? "");
                    setPrior(saved.prior ?? "");
                    setChecked(saved.checked ?? []);
                }
            }
        } catch  {}
        setHydrated(true);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!hydrated) return;
        try {
            sessionStorage.setItem(SESSION_KEY, JSON.stringify({
                request,
                answers,
                result,
                brief,
                prior,
                checked
            }));
        } catch  {}
    }, [
        hydrated,
        request,
        answers,
        result,
        brief,
        prior,
        checked
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        router.prefetch("/results");
    }, [
        router
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!showResults || !hydrated) return;
        setBusy(false);
        headingRef.current?.focus({
            preventScroll: true
        });
    }, [
        showResults,
        hydrated
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!busy) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return ()=>{
            document.body.style.overflow = previous;
        };
    }, [
        busy
    ]);
    function setTheme(theme) {
        setDark(theme === "dark");
        document.documentElement.dataset.theme = theme;
        try {
            localStorage.setItem("briefready-dashboard-theme", theme);
        } catch  {}
    }
    function loadDemoRequest() {
        const current = demoCursor.current ?? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$demo$2d$requests$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].findIndex((demo)=>demo.text === request);
        let next = (current + 1) % __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$demo$2d$requests$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].length;
        if (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$demo$2d$requests$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"][next].text === request) next = (next + 1) % __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$demo$2d$requests$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].length;
        const demo = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$demo$2d$requests$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"][next];
        demoCursor.current = next;
        setRequest(demo.text);
        setError("");
        setNotice("");
        setDemoAnnouncement(`Demo ${next + 1} of ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$demo$2d$requests$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].length} loaded: ${demo.name}.`);
        if (sourceRef.current) sourceRef.current.scrollTop = 0;
    }
    async function run(next, reply = false) {
        if (active.current) return;
        if (request.trim().length < 3) {
            setError("Enter at least 3 characters to analyse a request.");
            sourceRef.current?.focus();
            return;
        }
        active.current = true;
        setBusy(true);
        setError("");
        setNotice("");
        const started = performance.now();
        let navigating = false;
        const controller = new AbortController();
        const timer = window.setTimeout(()=>controller.abort(), 25000);
        try {
            const response = await fetch("/api/analyse", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    request,
                    answers: next
                }),
                signal: controller.signal,
                cache: "no-store"
            });
            const payload = await response.json();
            if (!response.ok) throw new Error(payload.error || "Analysis failed. Try again.");
            const data = payload;
            if (result && result.brief !== brief) setPrior(brief);
            if (!reply && stale && (!result || result.brief === brief)) setPrior("");
            setResult(data);
            setAnswers(next);
            setBrief(data.brief);
            setFilter("All");
            setChecked((previous)=>reply ? previous.filter((id)=>data.checklist.some((f)=>f.id === id)) : []);
            if (!reply) {
                setDrafts({});
                setTab("Requirements");
            }
            setNotice(reply ? "Clarification applied. Your brief has been updated." : "");
            if (!reply && !showResults) {
                const remaining = reducedMotion ? 0 : 700 - (performance.now() - started);
                if (remaining > 0) await new Promise((resolve)=>window.setTimeout(resolve, remaining));
                navigating = true;
                router.push("/results");
            }
        } catch (e) {
            setError(e instanceof Error && e.name === "AbortError" ? "The request timed out. Try again." : e instanceof Error ? e.message : "Could not connect. Try again.");
        } finally{
            clearTimeout(timer);
            active.current = false;
            if (!navigating) setBusy(false);
        }
    }
    async function copy() {
        try {
            await navigator.clipboard.writeText(brief);
            setNotice("Brief copied.");
        } catch  {
            setError("Clipboard access is unavailable. Select and copy the brief in its editor.");
        }
    }
    async function copyQuestions() {
        if (!result?.questions.length) return;
        const text = result.questions.map((finding, index)=>index + 1 + ". " + finding.question).join("\n");
        try {
            await navigator.clipboard.writeText(text);
            setError("");
            setNotice("Client questions copied.");
        } catch  {
            setNotice("");
            setError("Clipboard access is unavailable. You can still select and copy the questions below.");
        }
    }
    function download() {
        const url = URL.createObjectURL(new Blob([
            brief
        ], {
            type: "text/markdown;charset=utf-8"
        }));
        const link = document.createElement("a");
        link.href = url;
        link.download = "BriefReady-project-brief.md";
        link.click();
        window.setTimeout(()=>URL.revokeObjectURL(url), 1500);
        setNotice("Markdown export prepared.");
    }
    const counts = states.map((s)=>result?.findings.filter((f)=>f.status === s).length ?? 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$MotionConfig$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MotionConfig"], {
        reducedMotion: "user",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                className: "skip",
                inert: busy,
                href: showResults ? "#output" : "#request",
                children: showResults ? "Skip to results" : "Skip to request"
            }, void 0, false, {
                fileName: "[project]/components/Workspace.tsx",
                lineNumber: 164,
                columnNumber: 45
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "dashboard-frame without-rail " + (showResults ? "result-view" : "input-view"),
                inert: busy,
                "aria-busy": busy,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "dashboard-main",
                    id: "top",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                            className: "nav-wrap",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$blur$2d$fade$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BlurFade"], {
                                as: "nav",
                                className: "nav-glass",
                                "aria-label": "Main",
                                blur: "4px",
                                duration: .3,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        className: "top-location",
                                        href: showResults ? "/#request" : "#request",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$scan$2d$line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ScanLine$3e$__["ScanLine"], {}, void 0, false, {
                                                fileName: "[project]/components/Workspace.tsx",
                                                lineNumber: 169,
                                                columnNumber: 88
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Brief workspace"
                                            }, void 0, false, {
                                                fileName: "[project]/components/Workspace.tsx",
                                                lineNumber: 169,
                                                columnNumber: 99
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/Workspace.tsx",
                                        lineNumber: 169,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "context-pill",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "dot Confirmed"
                                            }, void 0, false, {
                                                fileName: "[project]/components/Workspace.tsx",
                                                lineNumber: 170,
                                                columnNumber: 42
                                            }, this),
                                            "Team Cybertrons"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/Workspace.tsx",
                                        lineNumber: 170,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$animated$2d$theme$2d$toggler$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatedThemeToggler"], {
                                        theme: dark ? "dark" : "light",
                                        onThemeChange: setTheme
                                    }, void 0, false, {
                                        fileName: "[project]/components/Workspace.tsx",
                                        lineNumber: 171,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Workspace.tsx",
                                lineNumber: 168,
                                columnNumber: 38
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/Workspace.tsx",
                            lineNumber: 168,
                            columnNumber: 9
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                            className: "shell",
                            "aria-label": showResults ? "Analysis results" : "Brief workspace",
                            children: [
                                showResults ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$blur$2d$fade$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BlurFade"], {
                                    as: "section",
                                    className: "hero result-hero",
                                    duration: .48,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "hero-text",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "section-eyebrow",
                                                    children: "BriefReady / Results"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 174,
                                                    columnNumber: 139
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                    ref: headingRef,
                                                    tabIndex: -1,
                                                    children: [
                                                        "Analysis results",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "."
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 174,
                                                            columnNumber: 249
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 174,
                                                    columnNumber: 198
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    children: "Review what’s confirmed, resolve open questions, and finish your project brief."
                                                }, void 0, false, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 174,
                                                    columnNumber: 268
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/Workspace.tsx",
                                            lineNumber: 174,
                                            columnNumber: 112
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "hero-actions",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/#request",
                                                    className: "hero-secondary",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                            className: "back-icon"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 174,
                                                            columnNumber: 440
                                                        }, this),
                                                        "Back to request"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 174,
                                                    columnNumber: 390
                                                }, this),
                                                result && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "primary",
                                                    onClick: ()=>{
                                                        setTab("Project brief");
                                                        document.getElementById("output")?.scrollIntoView({
                                                            block: "start"
                                                        });
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$pen$2d$line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FilePenLine$3e$__["FilePenLine"], {}, void 0, false, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 174,
                                                            columnNumber: 644
                                                        }, this),
                                                        "Open project brief"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 174,
                                                    columnNumber: 508
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/Workspace.tsx",
                                            lineNumber: 174,
                                            columnNumber: 360
                                        }, this)
                                    ]
                                }, "results-hero", true, {
                                    fileName: "[project]/components/Workspace.tsx",
                                    lineNumber: 174,
                                    columnNumber: 26
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$blur$2d$fade$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BlurFade"], {
                                    as: "section",
                                    className: "hero",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "hero-text",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "section-eyebrow",
                                                    children: "CodeEncoders / Round 2"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 174,
                                                    columnNumber: 792
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                    children: [
                                                        "Brief workspace",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "."
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 174,
                                                            columnNumber: 872
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 174,
                                                    columnNumber: 853
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    children: "Turn a client request into a clear, evidence-backed project brief."
                                                }, void 0, false, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 174,
                                                    columnNumber: 891
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/Workspace.tsx",
                                            lineNumber: 174,
                                            columnNumber: 765
                                        }, this),
                                        result && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "hero-actions",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                className: "hero-secondary",
                                                href: "/results",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"], {}, void 0, false, {
                                                        fileName: "[project]/components/Workspace.tsx",
                                                        lineNumber: 174,
                                                        columnNumber: 1060
                                                    }, this),
                                                    "View last analysis"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/Workspace.tsx",
                                                lineNumber: 174,
                                                columnNumber: 1011
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/Workspace.tsx",
                                            lineNumber: 174,
                                            columnNumber: 981
                                        }, this)
                                    ]
                                }, "request-hero", true, {
                                    fileName: "[project]/components/Workspace.tsx",
                                    lineNumber: 174,
                                    columnNumber: 706
                                }, this),
                                showResults && result && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$blur$2d$fade$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BlurFade"], {
                                    className: "dashboard-metrics",
                                    "aria-label": "Analysis overview",
                                    delay: .05,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            className: "metric-card metric-featured",
                                            href: "#output",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Project readiness"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 176,
                                                            columnNumber: 76
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "metric-arrow",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {}, void 0, false, {
                                                                fileName: "[project]/components/Workspace.tsx",
                                                                lineNumber: 176,
                                                                columnNumber: 137
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 176,
                                                            columnNumber: 106
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 176,
                                                    columnNumber: 71
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    children: result ? result.score + "%" : "–"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 176,
                                                    columnNumber: 163
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    children: result ? "Confirmed findings" : "Awaiting request"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 176,
                                                    columnNumber: 213
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/Workspace.tsx",
                                            lineNumber: 176,
                                            columnNumber: 13
                                        }, this),
                                        states.map((state, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                className: "metric-card",
                                                href: "#output",
                                                onClick: ()=>{
                                                    setTab("Requirements");
                                                    setFilter(state);
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: state
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/Workspace.tsx",
                                                                lineNumber: 177,
                                                                columnNumber: 152
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "metric-arrow",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {}, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 177,
                                                                    columnNumber: 203
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/Workspace.tsx",
                                                                lineNumber: 177,
                                                                columnNumber: 172
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/Workspace.tsx",
                                                        lineNumber: 177,
                                                        columnNumber: 147
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: counts[i]
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/Workspace.tsx",
                                                        lineNumber: 177,
                                                        columnNumber: 229
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                        children: [
                                                            "Explicit requirements",
                                                            "Needs clarification",
                                                            "Decisions not yet made"
                                                        ][i]
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/Workspace.tsx",
                                                        lineNumber: 177,
                                                        columnNumber: 257
                                                    }, this)
                                                ]
                                            }, state, true, {
                                                fileName: "[project]/components/Workspace.tsx",
                                                lineNumber: 177,
                                                columnNumber: 36
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/Workspace.tsx",
                                    lineNumber: 175,
                                    columnNumber: 37
                                }, this),
                                !showResults && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "desk",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$blur$2d$fade$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BlurFade"], {
                                            as: "section",
                                            className: "panel request",
                                            id: "request",
                                            delay: .055,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "panel-head request-head",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "icon-box",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {}, void 0, false, {
                                                                fileName: "[project]/components/Workspace.tsx",
                                                                lineNumber: 179,
                                                                columnNumber: 189
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 179,
                                                            columnNumber: 162
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                            children: "Client request"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 179,
                                                            columnNumber: 207
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            className: "secondary demo-request",
                                                            "aria-controls": "client-text",
                                                            disabled: busy || !hydrated,
                                                            onClick: loadDemoRequest,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shuffle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shuffle$3e$__["Shuffle"], {
                                                                    "aria-hidden": "true"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 179,
                                                                    columnNumber: 370
                                                                }, this),
                                                                "Demo message"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 179,
                                                            columnNumber: 230
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 179,
                                                    columnNumber: 121
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "sr-only",
                                                    role: "status",
                                                    children: demoAnnouncement
                                                }, void 0, false, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 179,
                                                    columnNumber: 426
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    htmlFor: "client-text",
                                                    children: "Paste the client’s original message below."
                                                }, void 0, false, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 179,
                                                    columnNumber: 491
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                    id: "client-text",
                                                    ref: sourceRef,
                                                    disabled: busy,
                                                    value: request,
                                                    maxLength: 16000,
                                                    placeholder: "What would your client like to build?",
                                                    onChange: (e)=>{
                                                        setRequest(e.target.value);
                                                        setError("");
                                                        setNotice("");
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 179,
                                                    columnNumber: 570
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "request-actions",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "counter",
                                                            children: [
                                                                request.length.toLocaleString("en-US"),
                                                                " / 16,000"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 179,
                                                            columnNumber: 820
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            className: "primary",
                                                            disabled: busy,
                                                            onClick: ()=>run(stale ? [] : answers),
                                                            children: [
                                                                busy ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LoaderCircle$3e$__["LoaderCircle"], {
                                                                    className: "spin"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 179,
                                                                    columnNumber: 994
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$scan$2d$line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ScanLine$3e$__["ScanLine"], {}, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 179,
                                                                    columnNumber: 1029
                                                                }, this),
                                                                busy ? "Analysing…" : "Analyse request",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {}, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 179,
                                                                    columnNumber: 1082
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 179,
                                                            columnNumber: 902
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 179,
                                                    columnNumber: 787
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    className: "privacy",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2d$keyhole$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LockKeyhole$3e$__["LockKeyhole"], {}, void 0, false, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 179,
                                                            columnNumber: 1137
                                                        }, this),
                                                        "Session only · Processed without external AI"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 179,
                                                    columnNumber: 1110
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/Workspace.tsx",
                                            lineNumber: 179,
                                            columnNumber: 46
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$blur$2d$fade$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BlurFade"], {
                                            as: "aside",
                                            className: "panel readiness",
                                            id: "readiness",
                                            delay: .1,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "panel-head",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "icon-box",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {}, void 0, false, {
                                                                fileName: "[project]/components/Workspace.tsx",
                                                                lineNumber: 180,
                                                                columnNumber: 137
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 180,
                                                            columnNumber: 110
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                            children: "Project readiness"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 180,
                                                            columnNumber: 155
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 180,
                                                    columnNumber: 82
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "meter",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "score",
                                                            children: [
                                                                result ? result.score : "—",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: "%"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 180,
                                                                    columnNumber: 262
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 180,
                                                            columnNumber: 210
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: result ? "Confirmed findings" : "Awaiting request"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 180,
                                                            columnNumber: 282
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 180,
                                                    columnNumber: 187
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "meter-track",
                                                    "aria-hidden": "true",
                                                    children: Array.from({
                                                        length: 32
                                                    }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                            className: result && i < Math.round(result.score * 32 / 100) ? "filled" : ""
                                                        }, i, false, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 180,
                                                            columnNumber: 432
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 180,
                                                    columnNumber: 353
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "stat-list",
                                                    children: states.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                            className: "dot " + s
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/Workspace.tsx",
                                                                            lineNumber: 180,
                                                                            columnNumber: 591
                                                                        }, this),
                                                                        s
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 180,
                                                                    columnNumber: 585
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                                    children: counts[i]
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 180,
                                                                    columnNumber: 626
                                                                }, this)
                                                            ]
                                                        }, s, true, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 180,
                                                            columnNumber: 572
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 180,
                                                    columnNumber: 526
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                                                    className: "score-help",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                                            children: "How is readiness calculated?"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 180,
                                                            columnNumber: 690
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            children: [
                                                                "Confirmed findings ÷ all confirmed, unclear and missing findings × 100, rounded to the nearest percent.",
                                                                result && " Current calculation: " + result.confirmed + " ÷ " + result.total + " × 100."
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 180,
                                                            columnNumber: 737
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 180,
                                                    columnNumber: 658
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/Workspace.tsx",
                                            lineNumber: 180,
                                            columnNumber: 7
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/Workspace.tsx",
                                    lineNumber: 179,
                                    columnNumber: 24
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    "aria-live": "polite",
                                    className: "feedback",
                                    children: notice
                                }, void 0, false, {
                                    fileName: "[project]/components/Workspace.tsx",
                                    lineNumber: 181,
                                    columnNumber: 7
                                }, this),
                                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$blur$2d$fade$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BlurFade"], {
                                    as: "p",
                                    role: "alert",
                                    className: "warning",
                                    duration: .24,
                                    offset: 3,
                                    children: error
                                }, void 0, false, {
                                    fileName: "[project]/components/Workspace.tsx",
                                    lineNumber: 181,
                                    columnNumber: 72
                                }, this),
                                stale && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "warning",
                                    children: "The request has changed. Analyse it again to replace the previous results and clarifications."
                                }, void 0, false, {
                                    fileName: "[project]/components/Workspace.tsx",
                                    lineNumber: 181,
                                    columnNumber: 177
                                }, this),
                                showResults && result && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$blur$2d$fade$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BlurFade"], {
                                    as: "details",
                                    className: "result-source",
                                    delay: .08,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                            children: "View original client request"
                                        }, void 0, false, {
                                            fileName: "[project]/components/Workspace.tsx",
                                            lineNumber: 182,
                                            columnNumber: 94
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: result.documents.request
                                        }, void 0, false, {
                                            fileName: "[project]/components/Workspace.tsx",
                                            lineNumber: 182,
                                            columnNumber: 141
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/Workspace.tsx",
                                    lineNumber: 182,
                                    columnNumber: 33
                                }, this),
                                showResults && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                    id: "output",
                                    className: "output",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$blur$2d$fade$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BlurFade"], {
                                            delay: .09,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "output-heading",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                            children: "Analysis workspace"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 183,
                                                            columnNumber: 117
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "dot " + (result ? "Confirmed" : "idle")
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 183,
                                                                    columnNumber: 150
                                                                }, this),
                                                                result ? stale ? "Previous analysis" : "Analysed" : "Awaiting input"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 183,
                                                            columnNumber: 144
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 183,
                                                    columnNumber: 85
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "tabbar",
                                                    role: "group",
                                                    "aria-label": "Analysis views",
                                                    children: tabs.map(({ name, icon: Icon })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            "aria-pressed": tab === name,
                                                            onClick: ()=>setTab(name),
                                                            className: tab === name ? "selected" : "",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {}, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 184,
                                                                    columnNumber: 215
                                                                }, this),
                                                                name
                                                            ]
                                                        }, name, true, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 184,
                                                            columnNumber: 102
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 184,
                                                    columnNumber: 7
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/Workspace.tsx",
                                            lineNumber: 183,
                                            columnNumber: 63
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$blur$2d$fade$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BlurFade"], {
                                            className: "output-body",
                                            duration: .3,
                                            blur: "5px",
                                            offset: 4,
                                            direction: "up",
                                            children: !result ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "empty",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "empty-icon",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"], {}, void 0, false, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 187,
                                                            columnNumber: 70
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/Workspace.tsx",
                                                        lineNumber: 187,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        children: tab === "Requirements" ? "Your requirements will appear here" : tab + " will appear here"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/Workspace.tsx",
                                                        lineNumber: 187,
                                                        columnNumber: 93
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        children: hydrated ? "Analyse a client request to get started." : "Loading this session’s results…"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/Workspace.tsx",
                                                        lineNumber: 187,
                                                        columnNumber: 191
                                                    }, this),
                                                    hydrated && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        className: "secondary",
                                                        href: "/#request",
                                                        children: "Go to client request"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/Workspace.tsx",
                                                        lineNumber: 187,
                                                        columnNumber: 302
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/Workspace.tsx",
                                                lineNumber: 187,
                                                columnNumber: 18
                                            }, this) : tab === "Requirements" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "filters",
                                                        "aria-label": "Filter requirements",
                                                        children: [
                                                            "All",
                                                            ...states
                                                        ].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                "aria-pressed": s === filter,
                                                                onClick: ()=>setFilter(s),
                                                                children: s
                                                            }, s, false, {
                                                                fileName: "[project]/components/Workspace.tsx",
                                                                lineNumber: 188,
                                                                columnNumber: 127
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/Workspace.tsx",
                                                        lineNumber: 188,
                                                        columnNumber: 32
                                                    }, this),
                                                    result.findings.filter((f)=>filter === "All" || f.status === filter).map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                                            className: "finding",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "meta",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "badge " + f.status,
                                                                            children: f.status
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/Workspace.tsx",
                                                                            lineNumber: 188,
                                                                            columnNumber: 349
                                                                        }, this),
                                                                        f.kind
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 188,
                                                                    columnNumber: 327
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                    children: f.text
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 188,
                                                                    columnNumber: 416
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    children: f.reason
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 188,
                                                                    columnNumber: 433
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Evidence, {
                                                                    item: f,
                                                                    result: result
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 188,
                                                                    columnNumber: 450
                                                                }, this)
                                                            ]
                                                        }, f.id, true, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 188,
                                                            columnNumber: 287
                                                        }, this)),
                                                    !result.findings.some((f)=>filter === "All" || f.status === filter) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "empty",
                                                        children: "No matching findings."
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/Workspace.tsx",
                                                        lineNumber: 188,
                                                        columnNumber: 564
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/Workspace.tsx",
                                                lineNumber: 188,
                                                columnNumber: 30
                                            }, this) : tab === "Project brief" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "tools-row",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                htmlFor: "brief",
                                                                children: "Editable project brief"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/Workspace.tsx",
                                                                lineNumber: 189,
                                                                columnNumber: 60
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        onClick: copy,
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {}, void 0, false, {
                                                                                fileName: "[project]/components/Workspace.tsx",
                                                                                lineNumber: 189,
                                                                                columnNumber: 141
                                                                            }, this),
                                                                            "Copy"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/Workspace.tsx",
                                                                        lineNumber: 189,
                                                                        columnNumber: 118
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        onClick: download,
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2d$to$2d$line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDownToLine$3e$__["ArrowDownToLine"], {}, void 0, false, {
                                                                                fileName: "[project]/components/Workspace.tsx",
                                                                                lineNumber: 189,
                                                                                columnNumber: 188
                                                                            }, this),
                                                                            "Export .md"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/Workspace.tsx",
                                                                        lineNumber: 189,
                                                                        columnNumber: 161
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        onClick: ()=>window.print(),
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {}, void 0, false, {
                                                                                fileName: "[project]/components/Workspace.tsx",
                                                                                lineNumber: 189,
                                                                                columnNumber: 262
                                                                            }, this),
                                                                            "Print / PDF"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/components/Workspace.tsx",
                                                                        lineNumber: 189,
                                                                        columnNumber: 225
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/Workspace.tsx",
                                                                lineNumber: 189,
                                                                columnNumber: 113
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/Workspace.tsx",
                                                        lineNumber: 189,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                        id: "brief",
                                                        className: "brief-editor",
                                                        disabled: busy,
                                                        value: brief,
                                                        onChange: (e)=>setBrief(e.target.value)
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/Workspace.tsx",
                                                        lineNumber: 189,
                                                        columnNumber: 305
                                                    }, this),
                                                    prior && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                                                children: "Previous edited draft"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/Workspace.tsx",
                                                                lineNumber: 189,
                                                                columnNumber: 440
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                                                                children: prior
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/Workspace.tsx",
                                                                lineNumber: 189,
                                                                columnNumber: 480
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/Workspace.tsx",
                                                        lineNumber: 189,
                                                        columnNumber: 431
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/Workspace.tsx",
                                                lineNumber: 189,
                                                columnNumber: 31
                                            }, this) : tab === "Checklist" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "tools-row",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                children: "Confirmed deliverables"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/Workspace.tsx",
                                                                lineNumber: 190,
                                                                columnNumber: 56
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: [
                                                                    checked.length,
                                                                    " / ",
                                                                    result.checklist.length,
                                                                    " complete"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/Workspace.tsx",
                                                                lineNumber: 190,
                                                                columnNumber: 87
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/Workspace.tsx",
                                                        lineNumber: 190,
                                                        columnNumber: 29
                                                    }, this),
                                                    result.checklist.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "check-row",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    type: "checkbox",
                                                                    checked: checked.includes(f.id),
                                                                    onChange: ()=>setChecked((v)=>v.includes(f.id) ? v.filter((id)=>id !== f.id) : [
                                                                                ...v,
                                                                                f.id
                                                                            ])
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 190,
                                                                    columnNumber: 224
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: f.text
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 190,
                                                                    columnNumber: 368
                                                                }, this)
                                                            ]
                                                        }, f.id, true, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 190,
                                                            columnNumber: 184
                                                        }, this)),
                                                    !result.checklist.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "empty",
                                                        children: "No confirmed deliverables yet."
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/Workspace.tsx",
                                                        lineNumber: 190,
                                                        columnNumber: 428
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/Workspace.tsx",
                                                lineNumber: 190,
                                                columnNumber: 27
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    result.questions.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "tools-row",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                children: "Client questions"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/Workspace.tsx",
                                                                lineNumber: 191,
                                                                columnNumber: 66
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    onClick: copyQuestions,
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {}, void 0, false, {
                                                                            fileName: "[project]/components/Workspace.tsx",
                                                                            lineNumber: 191,
                                                                            columnNumber: 128
                                                                        }, this),
                                                                        "Copy questions"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 191,
                                                                    columnNumber: 96
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/Workspace.tsx",
                                                                lineNumber: 191,
                                                                columnNumber: 91
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/Workspace.tsx",
                                                        lineNumber: 191,
                                                        columnNumber: 39
                                                    }, this),
                                                    !result.questions.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "empty",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCheck$3e$__["CheckCheck"], {}, void 0, false, {
                                                                fileName: "[project]/components/Workspace.tsx",
                                                                lineNumber: 191,
                                                                columnNumber: 223
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                children: "All questions resolved"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/Workspace.tsx",
                                                                lineNumber: 191,
                                                                columnNumber: 236
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/Workspace.tsx",
                                                        lineNumber: 191,
                                                        columnNumber: 200
                                                    }, this),
                                                    result.questions.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                                            className: "finding",
                                                            onSubmit: (e)=>{
                                                                e.preventDefault();
                                                                run([
                                                                    ...answers,
                                                                    {
                                                                        target: f.id,
                                                                        text: drafts[f.id] || ""
                                                                    }
                                                                ], true);
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "meta",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "badge " + f.status,
                                                                            children: [
                                                                                f.priority,
                                                                                " priority"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/components/Workspace.tsx",
                                                                            lineNumber: 191,
                                                                            columnNumber: 455
                                                                        }, this),
                                                                        f.status
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 191,
                                                                    columnNumber: 433
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                    children: f.question
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 191,
                                                                    columnNumber: 535
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    children: f.relatedSources?.length ? f.reason : f.text
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 191,
                                                                    columnNumber: 556
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Evidence, {
                                                                    item: f,
                                                                    result: result
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 191,
                                                                    columnNumber: 609
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    htmlFor: "answer-" + f.id,
                                                                    children: "Client clarification"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 191,
                                                                    columnNumber: 645
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                                    id: "answer-" + f.id,
                                                                    required: true,
                                                                    maxLength: 1000,
                                                                    disabled: busy || stale,
                                                                    value: drafts[f.id] || "",
                                                                    onChange: (e)=>setDrafts({
                                                                            ...drafts,
                                                                            [f.id]: e.target.value
                                                                        })
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 191,
                                                                    columnNumber: 705
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    className: "secondary",
                                                                    disabled: busy || stale || !drafts[f.id]?.trim(),
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {}, void 0, false, {
                                                                            fileName: "[project]/components/Workspace.tsx",
                                                                            lineNumber: 191,
                                                                            columnNumber: 951
                                                                        }, this),
                                                                        "Apply clarification"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/Workspace.tsx",
                                                                    lineNumber: 191,
                                                                    columnNumber: 871
                                                                }, this)
                                                            ]
                                                        }, f.id, true, {
                                                            fileName: "[project]/components/Workspace.tsx",
                                                            lineNumber: 191,
                                                            columnNumber: 299
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/Workspace.tsx",
                                                lineNumber: 191,
                                                columnNumber: 7
                                            }, this)
                                        }, tab, false, {
                                            fileName: "[project]/components/Workspace.tsx",
                                            lineNumber: 186,
                                            columnNumber: 7
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/Workspace.tsx",
                                    lineNumber: 183,
                                    columnNumber: 23
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$blur$2d$fade$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BlurFade"], {
                                    as: "footer",
                                    duration: .32,
                                    delay: .12,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "brand-small",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers3$3e$__["Layers3"], {}, void 0, false, {
                                                    fileName: "[project]/components/Workspace.tsx",
                                                    lineNumber: 193,
                                                    columnNumber: 142
                                                }, this),
                                                "BriefReady"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/Workspace.tsx",
                                            lineNumber: 193,
                                            columnNumber: 112
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Team Cybertrons · CodeEncoders Hackathon · Round 2"
                                        }, void 0, false, {
                                            fileName: "[project]/components/Workspace.tsx",
                                            lineNumber: 193,
                                            columnNumber: 169
                                        }, this)
                                    ]
                                }, showResults ? "results-footer" : "request-footer", true, {
                                    fileName: "[project]/components/Workspace.tsx",
                                    lineNumber: 193,
                                    columnNumber: 7
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Workspace.tsx",
                            lineNumber: 173,
                            columnNumber: 9
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Workspace.tsx",
                    lineNumber: 167,
                    columnNumber: 7
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Workspace.tsx",
                lineNumber: 165,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                className: "print-brief",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                    children: brief
                }, void 0, false, {
                    fileName: "[project]/components/Workspace.tsx",
                    lineNumber: 194,
                    columnNumber: 57
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Workspace.tsx",
                lineNumber: 194,
                columnNumber: 24
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                initial: false,
                children: busy && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                    className: "analysis-stage",
                    role: "status",
                    "aria-live": "polite",
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1,
                        transition: {
                            duration: reducedMotion ? 0 : .18
                        }
                    },
                    exit: {
                        opacity: 0,
                        transition: {
                            duration: reducedMotion ? 0 : .42,
                            ease: [
                                .33,
                                0,
                                .2,
                                1
                            ]
                        }
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$blur$2d$fade$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BlurFade"], {
                        className: "analysis-stage-inner",
                        duration: .33,
                        blur: "5px",
                        direction: "up",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$metaball$2d$loader$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                className: "analysis-orbit",
                                size: 184,
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/Workspace.tsx",
                                lineNumber: 195,
                                columnNumber: 397
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "section-eyebrow",
                                children: "BriefReady"
                            }, void 0, false, {
                                fileName: "[project]/components/Workspace.tsx",
                                lineNumber: 195,
                                columnNumber: 471
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: showResults ? "Updating your brief" : "Analysing your request"
                            }, void 0, false, {
                                fileName: "[project]/components/Workspace.tsx",
                                lineNumber: 195,
                                columnNumber: 520
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: showResults ? "Applying your clarification to the project brief." : "Separating confirmed requirements, open questions and missing decisions."
                            }, void 0, false, {
                                fileName: "[project]/components/Workspace.tsx",
                                lineNumber: 195,
                                columnNumber: 593
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Workspace.tsx",
                        lineNumber: 195,
                        columnNumber: 313
                    }, this)
                }, "analysis-stage", false, {
                    fileName: "[project]/components/Workspace.tsx",
                    lineNumber: 195,
                    columnNumber: 47
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Workspace.tsx",
                lineNumber: 195,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Workspace.tsx",
        lineNumber: 164,
        columnNumber: 10
    }, this);
}
}),"[project]/components/ui/animated-theme-toggler.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AnimatedThemeToggler",
    ()=>AnimatedThemeToggler
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$dom$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-dom.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/moon.js [app-ssr] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sun.js [app-ssr] (ecmascript) <export default as Sun>");
"use client";
;
;
;
;
function AnimatedThemeToggler({ theme, onThemeChange }) {
    const active = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const dark = theme === "dark";
    function toggle(button) {
        if (active.current) return;
        const apply = ()=>onThemeChange(dark ? "light" : "dark");
        if (typeof document.startViewTransition !== "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.visibilityState !== "visible") {
            apply();
            return;
        }
        const bounds = button.getBoundingClientRect();
        const x = bounds.left + bounds.width / 2;
        const y = bounds.top + bounds.height / 2;
        const w = window.innerWidth;
        const h = window.innerHeight;
        const radius = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
        // Percentages keep the wipe centered on the button at fractional display scales.
        const point = `${x / w * 100}% ${y / h * 100}%`;
        const distance = radius / (Math.hypot(w, h) / Math.SQRT2) * 100;
        const root = document.documentElement;
        const clear = ()=>{
            delete root.dataset.themeTransition;
            root.style.removeProperty("--theme-wipe-from");
            root.style.removeProperty("--theme-wipe-to");
            active.current = false;
        };
        active.current = true;
        root.dataset.themeTransition = "circle";
        root.style.setProperty("--theme-wipe-from", `circle(0% at ${point})`);
        root.style.setProperty("--theme-wipe-to", `circle(${distance}% at ${point})`);
        try {
            const transition = document.startViewTransition(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$dom$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["flushSync"])(apply));
            void transition.ready.catch(()=>{});
            void transition.finished.then(clear, clear);
        } catch  {
            clear();
            apply();
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        className: "theme",
        type: "button",
        onClick: (event)=>toggle(event.currentTarget),
        "aria-label": dark ? "Switch to light theme" : "Switch to dark theme",
        children: dark ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"], {
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/components/ui/animated-theme-toggler.tsx",
            lineNumber: 65,
            columnNumber: 15
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/components/ui/animated-theme-toggler.tsx",
            lineNumber: 65,
            columnNumber: 44
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ui/animated-theme-toggler.tsx",
        lineNumber: 59,
        columnNumber: 5
    }, this);
}
}),"[project]/components/ui/blur-fade.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BlurFade",
    ()=>BlurFade
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-ssr] (ecmascript)");
"use client";
;
;
// Adapted from Magic UI Blur Fade (MIT). See THIRD_PARTY_NOTICES.md.
const elements = {
    div: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div,
    section: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].section,
    aside: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].aside,
    nav: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].nav,
    main: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].main,
    details: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].details,
    footer: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].footer,
    p: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].p
};
function BlurFade({ as = "div", children, duration = .4, delay = 0, offset = 6, direction = "down", blur = "6px", ...props }) {
    const reducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const axis = direction === "left" || direction === "right" ? "x" : "y";
    const variants = {
        hidden: {
            [axis]: direction === "down" || direction === "right" ? -offset : offset,
            opacity: 0,
            filter: `blur(${blur})`
        },
        visible: {
            x: 0,
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            transitionEnd: {
                filter: "none"
            }
        }
    };
    const Element = elements[as];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Element, {
        ...props,
        "data-blur-fade": "",
        initial: reducedMotion ? false : "hidden",
        animate: "visible",
        variants: variants,
        transition: {
            delay: reducedMotion ? 0 : delay,
            duration: reducedMotion ? 0 : duration,
            ease: "easeOut"
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/components/ui/blur-fade.tsx",
        lineNumber: 60,
        columnNumber: 5
    }, this);
}
}),"[project]/components/ui/dia-text-reveal.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DiaTextReveal",
    ()=>DiaTextReveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/animation/animate/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-motion-value.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-transform.mjs [app-ssr] (ecmascript)");
"use client";
;
;
;
// Adapted from Magic UI Dia Text Reveal (MIT). See THIRD_PARTY_NOTICES.md.
const BAND_HALF = 17;
const START = -BAND_HALF;
const END = 100 + BAND_HALF;
const COLORS = [
    "#3060f8",
    "#5c87ff",
    "#a9d4ff",
    "#e0efff",
    "#346dfd"
];
const TEXT = "var(--ink)";
const sweepEase = (t)=>t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
function gradient(position) {
    const start = position - BAND_HALF;
    const end = position + BAND_HALF;
    if (start >= 100) return `linear-gradient(90deg, ${TEXT}, ${TEXT})`;
    const stops = start > 0 ? [
        `${TEXT} 0%`,
        `${TEXT} ${start.toFixed(2)}%`
    ] : [];
    COLORS.forEach((color, index)=>{
        const stop = start + index * 2 * BAND_HALF / (COLORS.length - 1);
        stops.push(`${color} ${stop.toFixed(2)}%`);
    });
    if (end < 100) stops.push(`transparent ${end.toFixed(2)}%`, "transparent 100%");
    return `linear-gradient(90deg, ${stops.join(", ")})`;
}
function DiaTextReveal({ text, onComplete }) {
    const reducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const sweep = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMotionValue"])(START);
    const backgroundImage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTransform"])(sweep, gradient);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (reducedMotion) {
            onComplete();
            return;
        }
        sweep.set(START);
        const animation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["animate"])(sweep, END, {
            duration: 1.35,
            delay: .1,
            ease: sweepEase,
            onComplete
        });
        return ()=>animation.stop();
    }, [
        onComplete,
        reducedMotion,
        sweep
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
        className: "dia-text-reveal",
        "data-dia-reveal": "",
        style: {
            backgroundImage,
            color: "transparent",
            backgroundClip: "text",
            WebkitBackgroundClip: "text"
        },
        children: text
    }, void 0, false, {
        fileName: "[project]/components/ui/dia-text-reveal.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
}),"[project]/components/ui/metaball-loader.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "MetaballLoader",
    ()=>MetaballLoader,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// Metaball Loader by Louis Studios (21st, MIT). See THIRD_PARTY_NOTICES.md.
// 140+ more hand-made React components at https://studios.lou15.com/?ref=21st-code
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
// One seamless loop. Beads travel 2.5 laps around the ring while the ring turns
// half a turn, which lands every bead back on its own starting state.
const LOOP = 12;
const LAPS = 2.5;
// A density wave rides the ring a little slower than the beads: where it
// crowds them they fuse into a chain, where it thins them out they pinch apart.
const CROWD = 0.12;
const CROWD_LAPS = 0.5;
const CROWD_AT = -1.96;
const TAU = Math.PI * 2;
// The track: a tilted ellipse. Units are scene units, the canvas half-size is VIEW units.
const RING = {
    x: 0.0115,
    y: -0.0004,
    a: 0.9542,
    b: 0.5154,
    tilt: -0.7719
};
const RING_RMS = Math.sqrt((RING.a * RING.a + RING.b * RING.b) / 2);
const VIEW = 1.25;
// Beads swell on the long sides of the ring and shrink where it turns tightly,
// so they crowd and fuse at the two ends and pinch apart along the sides.
const SWELL = 0.57;
// Bead states at t = 0, fitted to the reference still, in ring order.
// ring angle, radial offset, size, aspect (along the path), tilt off the path,
// and the neck radius this bead shares with the bead before it.
// prettier-ignore
const START = [
    -2.8303,
    -0.0083,
    0.2219,
    1.0739,
    -0.3467,
    0.14,
    -2.0853,
    0.0182,
    0.2663,
    1.1087,
    0.0849,
    0.1417,
    -1.3366,
    -0.0178,
    0.2831,
    1.0344,
    0.3093,
    0.2817,
    -0.5366,
    0.0082,
    0.2022,
    1.2797,
    0.9439,
    0.1433,
    0.3029,
    -0.001,
    0.1912,
    1.436,
    -0.4578,
    0.135,
    1.0609,
    -0.0002,
    0.2401,
    1.1389,
    -0.3306,
    0.1183,
    1.7501,
    -0.002,
    0.2661,
    1.1877,
    0.0899,
    0.1317,
    2.5108,
    0.0052,
    0.242,
    1.1876,
    0.0444,
    0.1383
];
const N = START.length / 6;
function pathSpeed(th) {
    return Math.hypot(RING.a * Math.sin(th), RING.b * Math.cos(th)) / RING_RMS;
}
function wave(at0, mean, amp, k, flip) {
    const c = Math.max(amp, Math.abs(at0 - mean) * 1.05);
    const s = Math.asin(Math.max(-1, Math.min(1, (at0 - mean) / c)));
    return {
        m: mean,
        c,
        k,
        p: flip ? Math.PI - s : s
    };
}
const waveAt = (w, ph)=>w.m + w.c * Math.sin(w.k * ph + w.p);
// Deterministic pseudo-random numbers so every mount moves the same way.
function rng(seed) {
    return ()=>{
        seed = seed + 0x6d2b79f5 | 0;
        let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}
const BEADS = (()=>{
    const r = rng(7);
    const out = [];
    for(let i = 0; i < N; i++){
        const [th, rho, size, aspect, turn, neck] = START.slice(i * 6, i * 6 + 6);
        const drift = [
            1,
            2,
            3
        ].map((k)=>({
                a: (0.01 + r() * 0.02) / k,
                k,
                p: r() * TAU
            }));
        // Undo the density wave so the bead sits exactly at its fitted angle at t = 0.
        let u = th;
        for(let n = 0; n < 24; n++){
            u -= (u + CROWD * Math.sin(u - CROWD_AT) - th) / (1 + CROWD * Math.cos(u - CROWD_AT));
        }
        out.push({
            th: u,
            base: size / Math.pow(pathSpeed(th), SWELL),
            drift,
            rho: wave(rho, 0, 0.012, 1 + Math.floor(r() * 2), r() < 0.5),
            breath: wave(1, 1, 0.05, 1 + Math.floor(r() * 3), r() < 0.5),
            aspect: wave(aspect, Math.max(1.08, (aspect + 1.02) / 2), 0.06, 1 + Math.floor(r() * 2), r() < 0.5),
            turn: wave(turn, 0, 0.15, 1, r() < 0.5),
            // Neck radius (scene units): thicker bridges linger longer before they snap.
            neck: wave(neck, Math.max(0.15, (neck + 0.12) / 2), 0.035, 1 + Math.floor(r() * 3), r() < 0.5)
        });
    }
    return out;
})();
// Beads may squeeze into each other only this far (scene units) before they
// start to shove the bead ahead, so a crowd reads as a chain, never a tube.
const OVERLAP = 0.04;
const CUSHION = 0.04;
// Ring order, so each bead knows the one ahead of it.
const ORDER = BEADS.map((b, i)=>[
        b.th,
        i
    ]).sort((a, b)=>a[0] - b[0]).map((x)=>x[1]);
const TH = new Float64Array(N);
const SIZE = new Float64Array(N);
const ASP = new Float64Array(N);
const TURN = new Float64Array(N);
const RHO = new Float64Array(N);
/** Writes bead centres, axes and orientation for time t (seconds) into the arrays. */ function solveBeads(t, pos, rad, neck) {
    const ph = TAU * ((t % LOOP + LOOP) % LOOP) / LOOP;
    const tilt = RING.tilt + ph / 2;
    const ct = Math.cos(tilt);
    const st = Math.sin(tilt);
    for(let i = 0; i < N; i++){
        const b = BEADS[i];
        let u = b.th + LAPS * ph;
        for (const d of b.drift)u += d.a * (Math.sin(d.k * ph + d.p) - Math.sin(d.p));
        TH[i] = u + CROWD * Math.sin(u - CROWD_AT - CROWD_LAPS * ph);
        SIZE[i] = b.base * waveAt(b.breath, ph);
        ASP[i] = Math.max(1, waveAt(b.aspect, ph));
        TURN[i] = waveAt(b.turn, ph);
        RHO[i] = waveAt(b.rho, ph);
    }
    // Soft collisions along the ring: a few relaxation passes, smooth in time.
    for(let pass = 0; pass < 4; pass++){
        for(let n = 0; n < N; n++){
            const i = ORDER[n];
            const j = ORDER[(n + 1) % N];
            const tj = TH[j] + (n === N - 1 ? TAU : 0) + Math.round((TH[i] - TH[j] - (n === N - 1 ? TAU : 0)) / TAU) * TAU;
            const dx = (RING.a + RHO[j]) * Math.cos(tj) - (RING.a + RHO[i]) * Math.cos(TH[i]);
            const dy = (RING.b + RHO[j]) * Math.sin(tj) - (RING.b + RHO[i]) * Math.sin(TH[i]);
            const reach = (k, th)=>{
                const s = SIZE[k] * Math.pow(pathSpeed(th), SWELL);
                const c = Math.cos(TURN[k]);
                const sn = Math.sin(TURN[k]);
                return s / Math.hypot(c / Math.sqrt(ASP[k]), sn * Math.sqrt(ASP[k]));
            };
            const deficit = reach(i, TH[i]) + reach(j, tj) - OVERLAP - Math.hypot(dx, dy);
            if (deficit <= -CUSHION) continue;
            const push = deficit >= CUSHION ? deficit : (deficit + CUSHION) * (deficit + CUSHION) / (4 * CUSHION);
            const dth = push / (RING_RMS * pathSpeed((TH[i] + tj) / 2)) / 2;
            TH[i] -= dth;
            TH[j] += dth;
        }
    }
    for(let i = 0; i < N; i++){
        const th = TH[i];
        const lx = (RING.a + RHO[i]) * Math.cos(th);
        const ly = (RING.b + RHO[i]) * Math.sin(th);
        const tx = -RING.a * Math.sin(th);
        const ty = RING.b * Math.cos(th);
        const size = SIZE[i] * Math.pow(pathSpeed(th), SWELL);
        const ang = Math.atan2(st * tx + ct * ty, ct * tx - st * ty) + TURN[i];
        pos[i * 4] = RING.x + ct * lx - st * ly;
        pos[i * 4 + 1] = RING.y + st * lx + ct * ly;
        pos[i * 4 + 2] = Math.cos(ang);
        pos[i * 4 + 3] = Math.sin(ang);
        rad[i * 2] = size * Math.sqrt(ASP[i]);
        rad[i * 2 + 1] = size / Math.sqrt(ASP[i]);
        if (neck) neck[i] = waveAt(BEADS[i].neck, ph);
    }
}
const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;
const frag = (derivatives)=>`
${derivatives ? "#extension GL_OES_standard_derivatives : enable" : ""}
precision highp float;
uniform vec2 uRes;
uniform vec4 uBead[${N}];
uniform vec2 uAxis[${N}];
uniform float uNeck[${N}];
uniform vec4 uColor;

// Distance to a rotated ellipse (close to exact near the outline).
float ellipse(vec2 p, vec4 b, vec2 r) {
  vec2 d = p - b.xy;
  vec2 q = vec2(b.z * d.x + b.w * d.y, -b.w * d.x + b.z * d.y);
  float k0 = length(q / r);
  float k1 = length(q / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 1e-5);
}

// Polynomial smooth minimum: a concave neck that pinches off cleanly.
float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

void main() {
  float unit = ${VIEW.toFixed(4)} / (0.5 * uRes.y);
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) * unit;
  p.y = -p.y;
  float d = ellipse(p, uBead[0], uAxis[0]);
  for (int i = 1; i < ${N}; i++) d = smin(d, ellipse(p, uBead[i], uAxis[i]), uNeck[i]);
  ${derivatives ? "float w = max(length(vec2(dFdx(d), dFdy(d))), 1e-6);" : "float w = unit;"}
  float a = clamp(0.5 - d / w, 0.0, 1.0);
  gl_FragColor = vec4(uColor.rgb, 1.0) * (uColor.a * a);
}
`;
function compile(gl, type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(s));
    }
    return s;
}
// Resolve any CSS colour (rgb, oklch, color-mix…) to straight RGBA in 0..1.
function colorReader() {
    let last = "";
    let rgba = [
        0,
        0,
        0,
        1
    ];
    let ctx = null;
    return (css)=>{
        if (css === last) return rgba;
        last = css;
        const m = css.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/);
        if (m) {
            const al = m[4] === undefined ? 1 : m[4].endsWith("%") ? parseFloat(m[4]) / 100 : +m[4];
            rgba = [
                +m[1] / 255,
                +m[2] / 255,
                +m[3] / 255,
                al
            ];
            return rgba;
        }
        if (!ctx) {
            const c = document.createElement("canvas");
            c.width = c.height = 1;
            ctx = c.getContext("2d", {
                willReadFrequently: true
            });
        }
        if (ctx) {
            ctx.clearRect(0, 0, 1, 1);
            ctx.fillStyle = "#000";
            ctx.fillStyle = css;
            ctx.fillRect(0, 0, 1, 1);
            const d = ctx.getImageData(0, 0, 1, 1).data;
            const al = d[3] / 255;
            rgba = al > 0 ? [
                d[0] / 255 / al,
                d[1] / 255 / al,
                d[2] / 255 / al,
                al
            ] : [
                0,
                0,
                0,
                0
            ];
        }
        return rgba;
    };
}
function MetaballLoader({ size = 160, color = "currentColor", speed = 1, label = "Loading", className, style, ...props }) {
    const rootRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](null);
    const canvasRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](null);
    const [fallback, setFallback] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](false);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        const canvas = canvasRef.current;
        const root = rootRef.current;
        if (!canvas || !root) return;
        const gl = canvas.getContext("webgl", {
            premultipliedAlpha: true,
            alpha: true,
            antialias: false
        });
        if (!gl) {
            setFallback(true);
            return;
        }
        const derivatives = !!gl.getExtension("OES_standard_derivatives");
        const prog = gl.createProgram();
        const vs = compile(gl, gl.VERTEX_SHADER, VERT);
        const fs = compile(gl, gl.FRAGMENT_SHADER, frag(derivatives));
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            setFallback(true);
            return;
        }
        gl.useProgram(prog);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
            -1,
            -1,
            3,
            -1,
            -1,
            3
        ]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, "aPos");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        const uRes = gl.getUniformLocation(prog, "uRes");
        const uBead = gl.getUniformLocation(prog, "uBead");
        const uAxis = gl.getUniformLocation(prog, "uAxis");
        const uNeck = gl.getUniformLocation(prog, "uNeck");
        const uColor = gl.getUniformLocation(prog, "uColor");
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const px = Math.round(size * dpr);
        canvas.width = px;
        canvas.height = px;
        gl.viewport(0, 0, px, px);
        gl.clearColor(0, 0, 0, 0);
        const pos = new Float32Array(N * 4);
        const rad = new Float32Array(N * 2);
        const neck = new Float32Array(N);
        const readColor = colorReader();
        let raf = 0;
        let visible = true;
        const start = performance.now();
        const io = new IntersectionObserver(([e])=>{
            visible = e.isIntersecting;
            if (visible && !raf) raf = requestAnimationFrame(frame);
        });
        io.observe(canvas);
        function frame(now) {
            raf = 0;
            const t = (now - start) / 1000 * Math.max(speed, 0) * (reduce ? 0 : 1);
            solveBeads(t, pos, rad, neck);
            const [r, g, b, a] = readColor(getComputedStyle(root).color);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.uniform2f(uRes, px, px);
            gl.uniform4fv(uBead, pos);
            gl.uniform2fv(uAxis, rad);
            gl.uniform1fv(uNeck, neck);
            gl.uniform4f(uColor, r, g, b, a);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            if (visible && !reduce) raf = requestAnimationFrame(frame);
        }
        raf = requestAnimationFrame(frame);
        return ()=>{
            cancelAnimationFrame(raf);
            io.disconnect();
            gl.deleteProgram(prog);
            gl.deleteShader(vs);
            gl.deleteShader(fs);
            gl.deleteBuffer(buf);
        };
    }, [
        size,
        speed
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        role: "status",
        "aria-label": label,
        className: className,
        style: {
            width: size,
            height: size,
            position: "relative",
            ...style,
            ...color !== "currentColor" ? {
                color
            } : null
        },
        ...props,
        children: fallback ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StaticBeads, {}, void 0, false, {
            fileName: "[project]/components/ui/metaball-loader.tsx",
            lineNumber: 382,
            columnNumber: 19
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
            ref: canvasRef,
            style: {
                width: "100%",
                height: "100%",
                display: "block"
            }
        }, void 0, false, {
            fileName: "[project]/components/ui/metaball-loader.tsx",
            lineNumber: 382,
            columnNumber: 37
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ui/metaball-loader.tsx",
        lineNumber: 374,
        columnNumber: 5
    }, this);
}
// No WebGL: the opening pose as plain ellipses, turning slowly.
function StaticBeads() {
    const pos = new Float32Array(N * 4);
    const rad = new Float32Array(N * 2);
    solveBeads(0, pos, rad);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: `${-VIEW} ${-VIEW} ${VIEW * 2} ${VIEW * 2}`,
        "aria-hidden": "true",
        className: "metaball-loader-fallback",
        style: {
            width: "100%",
            height: "100%",
            display: "block",
            animation: "metaball-loader-turn 4s linear infinite"
        },
        children: [
            Array.from({
                length: N
            }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                    cx: pos[i * 4],
                    cy: pos[i * 4 + 1],
                    rx: rad[i * 2],
                    ry: rad[i * 2 + 1],
                    fill: "currentColor",
                    transform: `rotate(${Math.atan2(pos[i * 4 + 3], pos[i * 4 + 2]) * 180 / Math.PI} ${pos[i * 4]} ${pos[i * 4 + 1]})`
                }, i, false, {
                    fileName: "[project]/components/ui/metaball-loader.tsx",
                    lineNumber: 400,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: `@keyframes metaball-loader-turn{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.metaball-loader-fallback{animation:none!important}}`
            }, void 0, false, {
                fileName: "[project]/components/ui/metaball-loader.tsx",
                lineNumber: 410,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/metaball-loader.tsx",
        lineNumber: 393,
        columnNumber: 5
    }, this);
}
const __TURBOPACK__default__export__ = MetaballLoader;
})]})(),"[project]/lib/demo-requests.json.[json].cjs [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "name": "Bakery website",
        "text": "Hi! We need a four-page website for our bakery: Home, Menu, About and Contact. Please add a contact form. We'll send photos and menu copy. We need it live by Friday. Maybe add online ordering later, but no payments for this version."
    },
    {
        "name": "Gym bookings",
        "text": "Could you build a class booking page for our gym? Members need to see the weekly schedule and book a class. Coaches need a view of their own classes. We're not sure whether to allow cancellations on the same day. No subscriptions in this release."
    },
    {
        "name": "Clothing store",
        "text": "We're launching a store for 18 T-shirt designs. It needs product pages, size and color choices, a cart and online checkout. We'll supply product photos. We haven't chosen a payment provider or shipping rates. Please leave international shipping for later."
    },
    {
        "name": "Dental clinic",
        "text": "We need a site for our dental clinic with services, opening hours, directions and an appointment request form. Please collect only the patient's name and phone number. We'll call to confirm. Do not collect medical details or accept payments online."
    },
    {
        "name": "School admissions",
        "text": "Please build a school admissions page with entry requirements, a downloadable brochure and an enquiry form for parents. Our office will update the dates. Could we offer the brochure in Tamil and English? We haven't decided when applications should open."
    },
    {
        "name": "Food truck",
        "text": "Can you make a simple mobile site for our food truck? Show today's location, opening hours and the menu. I need to edit the location from my phone each morning. We don't want delivery, ordering or user accounts."
    },
    {
        "name": "Event registration",
        "text": "We're running a one-day design conference. Build a landing page with the schedule, speaker bios and registration for up to 150 people. Guests should get a confirmation email. Ticket pricing is not final. No livestream or virtual access for this edition."
    },
    {
        "name": "Photography portfolio",
        "text": "I need a photography portfolio with galleries for weddings, portraits and events. Add a form for date and location enquiries. I want it to feel premium and load quickly. Client proofing galleries can wait. I'll deliver the photos next Monday."
    },
    {
        "name": "Property listings",
        "text": "Please create a page for our rental listings. Visitors need to filter by area, rent and number of bedrooms, then request a viewing. Agents need an edit screen. We don't yet know whether to import from our spreadsheet. No online deposits."
    },
    {
        "name": "Restaurant reservations",
        "text": "We need a dinner reservation page for our restaurant. Guests should pick a date, time and party size. Bookings over six people should go to our phone line. Could reminder texts be optional? We haven't set the cancellation policy yet."
    },
    {
        "name": "NGO volunteering",
        "text": "Build a site for our coastal cleanup group. Visitors should see upcoming cleanups and sign up as volunteers. We need a page for safety guidelines and an email confirmation. Donations are not part of this release. We're still choosing who will publish event updates."
    },
    {
        "name": "Internal IT help desk",
        "text": "Our staff need a simple IT help desk. They should submit a ticket, attach a screenshot and track its status. Technicians need to assign tickets to themselves. Use our company sign-in. Reporting dashboards are nice to have, but not for the first release."
    },
    {
        "name": "Tutoring portal",
        "text": "We want a tutoring portal where students can see available subjects and request a trial lesson. Tutors need a page to share their schedules. Don't build live video. We're deciding whether parents should receive a copy of each confirmation email."
    },
    {
        "name": "Library catalogue",
        "text": "Please build a catalogue for our community library. Readers should search by title, author or genre and see whether a book is available. Librarians need to update availability. We don't need online renewals. We can send the first inventory as CSV."
    },
    {
        "name": "Inventory dashboard",
        "text": "We need a dashboard for a small warehouse. Staff must record stock in and out by SKU and see low-stock alerts. Landing on a report should show the most recent 30 days. We haven't agreed on the alert threshold. Don't integrate a courier API."
    },
    {
        "name": "Salon appointment form",
        "text": "We're opening a salon and need a site with service prices, stylist profiles and appointment requests. Separate bookings by stylist. We're not sure if the form should collect a deposit. Please don't include a store for hair products."
    },
    {
        "name": "Museum guide",
        "text": "We'd like a phone-friendly guide for museum visitors. Each exhibit should have a short description and a map pin. The first version should work in English and Tamil. Audio tours are optional for later. Tell us how our staff would update exhibit text."
    },
    {
        "name": "Café loyalty card",
        "text": "We need a digital stamp card for our café. Customers should see their stamp total. Staff should be able to add a stamp and redeem a reward once the card is full. We don't know whether the reward starts at eight or ten stamps. No payment features."
    },
    {
        "name": "Apartment maintenance",
        "text": "Create a maintenance request portal for our apartment residents. Residents should submit an issue, add photos and see status. The building manager should assign a contractor. Don't show residents other units' requests. We haven't agreed on response time targets."
    },
    {
        "name": "Travel enquiry site",
        "text": "We need a website for our weekend travel packages. Show sample itineraries, dates and starting prices. Visitors should send an enquiry including group size and preferred dates. No instant bookings or payments. We may add reviews if we can confirm permission."
    },
    {
        "name": "Course landing page",
        "text": "Please build a landing page for our beginner design course. It needs a syllabus, tutor bio, pricing section and a waitlist form. Keep lesson videos off the site. We want it to look modern, but haven't sent a visual reference yet."
    },
    {
        "name": "Meal-prep subscription",
        "text": "We need a landing page for weekly meal plans and an order-interest form. Visitors need to select vegetarian or non-vegetarian options and indicate serving count. Automatic subscription billing is not in scope. Delivery areas are still being decided."
    },
    {
        "name": "Sports league schedule",
        "text": "Please build a site for our local football league. Fans should see fixtures, results and a league table. Team captains should submit scores and an organiser should approve them. Don't add player profiles yet. Our postponed match rules aren't final."
    },
    {
        "name": "Hardware installation enquiries",
        "text": "We're a solar installation business. We need a page with our services, example projects and a callback form. The form should collect a postcode and preferred contact time. Please don't estimate savings on the site. We haven't chosen who should receive the form emails."
    }
];
})];

//# sourceMappingURL=_0twg5boro19zl._.js.map
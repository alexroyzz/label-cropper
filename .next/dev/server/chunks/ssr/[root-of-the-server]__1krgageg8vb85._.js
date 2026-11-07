module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/app/[[...slug]]/page.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RoutePage,
    "dynamicParams",
    ()=>dynamicParams,
    "generateMetadata",
    ()=>generateMetadata,
    "generateStaticParams",
    ()=>generateStaticParams
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$App$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/App.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Blog$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/Blog.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoPages$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/seoPages.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/site.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoSchema$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/seoSchema.js [app-rsc] (ecmascript) <locals>");
;
;
;
;
;
;
;
const dynamicParams = false;
function pathnameFromSlug(slug = []) {
    return slug.length ? `/${slug.join("/")}` : "/";
}
function generateStaticParams() {
    return Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoPages$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["SEO_PAGES"]).map((pathname)=>({
            slug: pathname === "/" ? [] : pathname.slice(1).split("/")
        }));
}
async function generateMetadata({ params }) {
    const { slug } = await params;
    const page = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoPages$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["SEO_PAGES"][pathnameFromSlug(slug)];
    if (!page) return {};
    const socialTitle = page.ogTitle || page.title;
    const socialDescription = page.ogDescription || page.description;
    const languages = page.alternates ? Object.fromEntries(page.alternates.map(({ hreflang, href })=>[
            hreflang,
            href
        ])) : undefined;
    const image = `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORIGIN"]}/og-image.jpg`;
    return {
        title: {
            absolute: page.title
        },
        description: page.description,
        alternates: {
            canonical: page.canonical,
            ...languages ? {
                languages
            } : {}
        },
        openGraph: {
            type: page.post ? "article" : "website",
            siteName: "LabelCrop",
            title: socialTitle,
            description: socialDescription,
            url: page.canonical,
            locale: page.locale || "en_IN",
            images: [
                {
                    url: image,
                    width: 1200,
                    height: 630,
                    alt: "LabelCrop Free Meesho and Flipkart Shipping Label Cropper"
                }
            ],
            ...page.post ? {
                publishedTime: page.post.date,
                modifiedTime: page.post.updated || page.post.date
            } : {}
        },
        twitter: {
            card: "summary_large_image",
            title: socialTitle,
            description: socialDescription,
            images: [
                image
            ]
        }
    };
}
async function RoutePage({ params }) {
    const { slug } = await params;
    const pathname = pathnameFromSlug(slug);
    const page = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoPages$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["SEO_PAGES"][pathname];
    if (!page) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    const jsonLd = JSON.stringify((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoSchema$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSeoSchema"])(page)).replace(/</g, "\\u003c");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("script", {
                type: "application/ld+json",
                dangerouslySetInnerHTML: {
                    __html: jsonLd
                }
            }, void 0, false, {
                fileName: "[project]/app/[[...slug]]/page.js",
                lineNumber: 82,
                columnNumber: 7
            }, this),
            [
                "blog",
                "article",
                "bloglang"
            ].includes(page.type) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Blog$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                page: page
            }, void 0, false, {
                fileName: "[project]/app/[[...slug]]/page.js",
                lineNumber: 87,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$App$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                pathname: pathname
            }, void 0, false, {
                fileName: "[project]/app/[[...slug]]/page.js",
                lineNumber: 89,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/[[...slug]]/page.js",
        lineNumber: 81,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/[[...slug]]/page.js [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/[[...slug]]/page.js [app-rsc] (ecmascript)"));
}),
"[project]/src/App.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>App
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$CropTool$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/CropTool.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Footer$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/Footer.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Icon$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/Icon.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$LegalPage$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/LegalPage.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$SeoPageContent$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/SeoPageContent.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$SeoSections$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/SeoSections.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ThemeToggle$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/ThemeToggle.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoPages$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/seoPages.js [app-rsc] (ecmascript) <locals>");
;
;
;
;
;
;
;
;
;
function App({ pathname }) {
    const seoPage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoPages$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getSeoPage"])(pathname);
    const nav = [
        [
            "/",
            "Home",
            "home"
        ],
        [
            "/meesho-label-cropper",
            "Meesho Cropper",
            "meesho"
        ],
        [
            "/flipkart-label-cropper",
            "Flipkart Cropper",
            "flipkart"
        ],
        [
            "/#marketplace-guides",
            "Guides",
            "more"
        ],
        [
            "/how-to-crop-shipping-labels",
            "How-to Guide",
            "tutorial"
        ],
        [
            "/blog",
            "Blog",
            "blog"
        ]
    ];
    const header = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: "topbar",
        "aria-label": "Main navigation",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                className: "brand",
                href: "/",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "brand-mark",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Icon$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            name: "layers",
                            size: 20
                        }, void 0, false, {
                            fileName: "[project]/src/App.jsx",
                            lineNumber: 24,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/App.jsx",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Label Cropper"
                    }, void 0, false, {
                        fileName: "[project]/src/App.jsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/App.jsx",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "nav-links",
                children: nav.map(([href, label, type])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: href,
                        className: seoPage.type === type ? "active" : "",
                        children: label
                    }, href, false, {
                        fileName: "[project]/src/App.jsx",
                        lineNumber: 30,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/App.jsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "nav-end",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ThemeToggle$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                        fileName: "[project]/src/App.jsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: [
                            "privacy",
                            "terms"
                        ].includes(seoPage.type) ? "/#label-tool" : "#label-tool",
                        className: "nav-cta",
                        children: "Free Tool"
                    }, void 0, false, {
                        fileName: "[project]/src/App.jsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                        className: "mobile-nav",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                "aria-label": "Menu",
                                children: "☰"
                            }, void 0, false, {
                                fileName: "[project]/src/App.jsx",
                                lineNumber: 52,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: nav.map(([href, label])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: href,
                                        children: label
                                    }, href, false, {
                                        fileName: "[project]/src/App.jsx",
                                        lineNumber: 55,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/App.jsx",
                                lineNumber: 53,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/App.jsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/App.jsx",
                lineNumber: 39,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/App.jsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
    if ([
        "privacy",
        "terms"
    ].includes(seoPage.type)) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "app-shell",
        children: [
            header,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$LegalPage$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                page: seoPage
            }, void 0, false, {
                fileName: "[project]/src/App.jsx",
                lineNumber: 69,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Footer$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/App.jsx",
                lineNumber: 70,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/App.jsx",
        lineNumber: 67,
        columnNumber: 7
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "app-shell",
        children: [
            header,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$CropTool$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                initialPlatform: seoPage.platform,
                heading: seoPage.h1,
                intro: seoPage.intro
            }, void 0, false, {
                fileName: "[project]/src/App.jsx",
                lineNumber: 77,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "feature-strip",
                "aria-label": "Tool features",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Icon$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    name: "bolt",
                                    size: 26
                                }, void 0, false, {
                                    fileName: "[project]/src/App.jsx",
                                    lineNumber: 85,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/App.jsx",
                                lineNumber: 84,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "Fast & Easy"
                                    }, void 0, false, {
                                        fileName: "[project]/src/App.jsx",
                                        lineNumber: 88,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Upload, crop and download in seconds."
                                    }, void 0, false, {
                                        fileName: "[project]/src/App.jsx",
                                        lineNumber: 89,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/App.jsx",
                                lineNumber: 87,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/App.jsx",
                        lineNumber: 83,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Icon$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    name: "shield",
                                    size: 26
                                }, void 0, false, {
                                    fileName: "[project]/src/App.jsx",
                                    lineNumber: 94,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/App.jsx",
                                lineNumber: 93,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "100% Private"
                                    }, void 0, false, {
                                        fileName: "[project]/src/App.jsx",
                                        lineNumber: 97,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "All processing happens in your browser."
                                    }, void 0, false, {
                                        fileName: "[project]/src/App.jsx",
                                        lineNumber: 98,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/App.jsx",
                                lineNumber: 96,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/App.jsx",
                        lineNumber: 92,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Icon$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    name: "printer",
                                    size: 26
                                }, void 0, false, {
                                    fileName: "[project]/src/App.jsx",
                                    lineNumber: 103,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/App.jsx",
                                lineNumber: 102,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "Print-Ready"
                                    }, void 0, false, {
                                        fileName: "[project]/src/App.jsx",
                                        lineNumber: 106,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Download high-quality cropped PDFs."
                                    }, void 0, false, {
                                        fileName: "[project]/src/App.jsx",
                                        lineNumber: 107,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/App.jsx",
                                lineNumber: 105,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/App.jsx",
                        lineNumber: 101,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Icon$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    name: "grid",
                                    size: 26
                                }, void 0, false, {
                                    fileName: "[project]/src/App.jsx",
                                    lineNumber: 112,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/App.jsx",
                                lineNumber: 111,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "Meesho & Flipkart"
                                    }, void 0, false, {
                                        fileName: "[project]/src/App.jsx",
                                        lineNumber: 115,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Auto-detect for Meesho and Flipkart labels, with manual crop when you need it."
                                    }, void 0, false, {
                                        fileName: "[project]/src/App.jsx",
                                        lineNumber: 116,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/App.jsx",
                                lineNumber: 114,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/App.jsx",
                        lineNumber: 110,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/App.jsx",
                lineNumber: 82,
                columnNumber: 7
            }, this),
            seoPage.type === "home" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$SeoSections$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/App.jsx",
                lineNumber: 124,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$SeoPageContent$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                page: seoPage
            }, void 0, false, {
                fileName: "[project]/src/App.jsx",
                lineNumber: 126,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Footer$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/App.jsx",
                lineNumber: 128,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/App.jsx",
        lineNumber: 75,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/Blog.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BlogPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$blogPosts$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/blogPosts.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Rich$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/Rich.jsx [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Faq$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/Faq.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Figures$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/Figures.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/langs/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Footer$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/Footer.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/platforms.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guides$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/guides.js [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
;
// Paragraphs, lists, an optional illustration and optional h3 sub-sections of one article section.
function Blocks({ s }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            s.p && s.p.map((t, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Rich$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"], {
                        text: t
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 16,
                        columnNumber: 11
                    }, this)
                }, k, false, {
                    fileName: "[project]/src/Blog.jsx",
                    lineNumber: 15,
                    columnNumber: 9
                }, this)),
            s.note && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "note",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Rich$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"], {
                    text: s.note
                }, void 0, false, {
                    fileName: "[project]/src/Blog.jsx",
                    lineNumber: 21,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 20,
                columnNumber: 9
            }, this),
            s.fig && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Figures$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                ...s.fig
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 24,
                columnNumber: 17
            }, this),
            s.ul && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                children: s.ul.map((t, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Rich$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"], {
                            text: t
                        }, void 0, false, {
                            fileName: "[project]/src/Blog.jsx",
                            lineNumber: 29,
                            columnNumber: 15
                        }, this)
                    }, k, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 28,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 26,
                columnNumber: 9
            }, this),
            s.ol && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                children: s.ol.map((t, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Rich$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"], {
                            text: t
                        }, void 0, false, {
                            fileName: "[project]/src/Blog.jsx",
                            lineNumber: 38,
                            columnNumber: 15
                        }, this)
                    }, k, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 37,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 35,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Blog.jsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
function Header() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: "topbar",
        "aria-label": "Main navigation",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                className: "brand",
                href: "/",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "brand-mark",
                        children: "LC"
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Label Cropper"
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 52,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "nav-links",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "/",
                        children: "Home"
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "/meesho-label-cropper",
                        children: "Meesho Cropper"
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "/flipkart-label-cropper",
                        children: "Flipkart Cropper"
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "/how-to-crop-shipping-labels",
                        children: "How-to Guide"
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "/blog",
                        className: "active",
                        children: "Blog"
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "nav-end",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: "/#label-tool",
                    className: "nav-cta",
                    children: "Free Tool"
                }, void 0, false, {
                    fileName: "[project]/src/Blog.jsx",
                    lineNumber: 64,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 63,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Blog.jsx",
        lineNumber: 49,
        columnNumber: 5
    }, this);
}
function LangLinks({ platform, current }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: "lang-switch",
        "aria-label": "Languages",
        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LANGS"].map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: platform ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guides$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pathFor"])(l, platform) : l.code === "en" ? "/blog" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guides$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hubPath"])(l),
                hrefLang: l.hreflang,
                lang: l.hreflang,
                "aria-current": l.code === current ? "true" : undefined,
                className: l.code === current ? "on" : "",
                children: l.native
            }, l.code, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 76,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/Blog.jsx",
        lineNumber: 74,
        columnNumber: 5
    }, this);
}
function BlogIndex({ page }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "blog-wrap",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                children: page.h1
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 94,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "blog-lead",
                children: page.intro
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 95,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Read in your language"
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 96,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(LangLinks, {
                current: "en"
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 97,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "blog-grid",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$blogPosts$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ENGLISH_POSTS"].map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: "blog-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "blog-cat",
                                children: p.category
                            }, void 0, false, {
                                fileName: "[project]/src/Blog.jsx",
                                lineNumber: 101,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: `/blog/${p.slug}`,
                                    children: p.title
                                }, void 0, false, {
                                    fileName: "[project]/src/Blog.jsx",
                                    lineNumber: 103,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Blog.jsx",
                                lineNumber: 102,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: p.description
                            }, void 0, false, {
                                fileName: "[project]/src/Blog.jsx",
                                lineNumber: 105,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "blog-meta",
                                children: [
                                    p.minutes,
                                    " min read"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Blog.jsx",
                                lineNumber: 106,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                className: "blog-more",
                                href: `/blog/${p.slug}`,
                                "aria-label": `Read article: ${p.title}`,
                                children: "Read article →"
                            }, void 0, false, {
                                fileName: "[project]/src/Blog.jsx",
                                lineNumber: 107,
                                columnNumber: 13
                            }, this)
                        ]
                    }, p.slug, true, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 100,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 98,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Blog.jsx",
        lineNumber: 93,
        columnNumber: 5
    }, this);
}
function LangHub({ page }) {
    const lang = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LANG_BY_CODE"][page.langCode];
    const posts = [
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$blogPosts$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LOCAL_POSTS"],
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$blogPosts$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ENGLISH_POSTS"]
    ].filter((p)=>p.lang === lang.code);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "blog-wrap",
        lang: lang.hreflang,
        dir: lang.dir,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "crumbs",
                "aria-label": "Breadcrumb",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "/",
                        children: lang.ui.home
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 123,
                        columnNumber: 9
                    }, this),
                    " / ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "/blog",
                        children: lang.ui.blog
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 123,
                        columnNumber: 42
                    }, this),
                    " / ",
                    lang.native
                ]
            }, void 0, true, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 122,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                children: page.h1
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 125,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "blog-lead",
                children: page.intro
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 126,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "blog-grid",
                children: posts.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: "blog-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "blog-cat",
                                children: p.category
                            }, void 0, false, {
                                fileName: "[project]/src/Blog.jsx",
                                lineNumber: 130,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: p.path,
                                    children: p.title
                                }, void 0, false, {
                                    fileName: "[project]/src/Blog.jsx",
                                    lineNumber: 132,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Blog.jsx",
                                lineNumber: 131,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: p.description
                            }, void 0, false, {
                                fileName: "[project]/src/Blog.jsx",
                                lineNumber: 134,
                                columnNumber: 13
                            }, this)
                        ]
                    }, p.slug, true, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 129,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 127,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(LangLinks, {
                current: lang.code
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 138,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Blog.jsx",
        lineNumber: 121,
        columnNumber: 5
    }, this);
}
function Article({ post }) {
    const lang = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LANG_BY_CODE"][post.lang];
    const ui = lang.ui;
    const related = post.relatedLinks || (post.related || []).map((s)=>({
            href: `/blog/${s}`,
            title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$blogPosts$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPost"])(s).title
        }));
    const sid = (i)=>`s${i + 1}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "blog-wrap article",
        lang: lang.hreflang,
        dir: lang.dir,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "crumbs",
                "aria-label": "Breadcrumb",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "/",
                        children: ui.home
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 151,
                        columnNumber: 9
                    }, this),
                    " / ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "/blog",
                        children: ui.blog
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 151,
                        columnNumber: 37
                    }, this),
                    lang.code !== "en" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            " ",
                            "/ ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guides$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hubPath"])(lang),
                                children: lang.native
                            }, void 0, false, {
                                fileName: "[project]/src/Blog.jsx",
                                lineNumber: 154,
                                columnNumber: 20
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 153,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 150,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "blog-cat",
                children: post.category
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 158,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                children: post.title
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 159,
                columnNumber: 7
            }, this),
            post.summary && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "blog-summary",
                children: post.summary
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 160,
                columnNumber: 24
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "blog-meta",
                children: [
                    post.minutes,
                    " ",
                    ui.minRead,
                    " · ",
                    ui.published,
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                        dateTime: post.date,
                        children: post.date
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 163,
                        columnNumber: 9
                    }, this),
                    post.updated && post.updated !== post.date && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            " ",
                            "· Updated ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                                dateTime: post.updated,
                                children: post.updated
                            }, void 0, false, {
                                fileName: "[project]/src/Blog.jsx",
                                lineNumber: 166,
                                columnNumber: 35
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 165,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 161,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "blog-lead",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Rich$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"], {
                    text: post.intro
                }, void 0, false, {
                    fileName: "[project]/src/Blog.jsx",
                    lineNumber: 171,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 170,
                columnNumber: 7
            }, this),
            post.platform && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "lang-box",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: ui.readIn
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 175,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(LangLinks, {
                        platform: post.platform,
                        current: lang.code
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 176,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 174,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "toc",
                "aria-label": ui.toc,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: ui.toc
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 180,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        children: [
                            post.sections.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: `#${s.id || sid(i)}`,
                                        children: s.h
                                    }, void 0, false, {
                                        fileName: "[project]/src/Blog.jsx",
                                        lineNumber: 184,
                                        columnNumber: 15
                                    }, this)
                                }, i, false, {
                                    fileName: "[project]/src/Blog.jsx",
                                    lineNumber: 183,
                                    columnNumber: 13
                                }, this)),
                            post.faq && post.faq.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "#faq",
                                    children: ui.faqH
                                }, void 0, false, {
                                    fileName: "[project]/src/Blog.jsx",
                                    lineNumber: 189,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Blog.jsx",
                                lineNumber: 188,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 181,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 179,
                columnNumber: 7
            }, this),
            post.sections.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    lang: s.lang,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            id: s.id || sid(i),
                            children: s.h
                        }, void 0, false, {
                            fileName: "[project]/src/Blog.jsx",
                            lineNumber: 196,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Blocks, {
                            s: s
                        }, void 0, false, {
                            fileName: "[project]/src/Blog.jsx",
                            lineNumber: 197,
                            columnNumber: 11
                        }, this),
                        s.sub && s.sub.map((x, j)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: x.h
                                    }, void 0, false, {
                                        fileName: "[project]/src/Blog.jsx",
                                        lineNumber: 200,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Blocks, {
                                        s: x
                                    }, void 0, false, {
                                        fileName: "[project]/src/Blog.jsx",
                                        lineNumber: 201,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, j, true, {
                                fileName: "[project]/src/Blog.jsx",
                                lineNumber: 199,
                                columnNumber: 13
                            }, this))
                    ]
                }, i, true, {
                    fileName: "[project]/src/Blog.jsx",
                    lineNumber: 195,
                    columnNumber: 9
                }, this)),
            post.faq && post.faq.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "faq",
                "aria-labelledby": "faq",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "faq",
                        children: ui.faqH
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 208,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Faq$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        items: post.faq
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 209,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 207,
                columnNumber: 9
            }, this),
            post.resources && post.resources.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "further-resources",
                        children: "Further resources"
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 214,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        children: post.resources.map(([t, u, d])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: u,
                                        children: t
                                    }, void 0, false, {
                                        fileName: "[project]/src/Blog.jsx",
                                        lineNumber: 218,
                                        columnNumber: 17
                                    }, this),
                                    " ",
                                    "– ",
                                    d
                                ]
                            }, u, true, {
                                fileName: "[project]/src/Blog.jsx",
                                lineNumber: 217,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 215,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 213,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "cta-box",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: ui.ctaText
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 228,
                        columnNumber: 9
                    }, this),
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        className: "button-primary",
                        href: post.cta || (post.platform ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PLATFORMS"][post.platform].path : "/#label-tool"),
                        children: ui.ctaBtn
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 229,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 227,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: post.relatedH || (post.platform ? ui.relatedH : "Related articles")
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 234,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        children: related.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: r.href,
                                    children: r.title
                                }, void 0, false, {
                                    fileName: "[project]/src/Blog.jsx",
                                    lineNumber: 238,
                                    columnNumber: 15
                                }, this)
                            }, r.href, false, {
                                fileName: "[project]/src/Blog.jsx",
                                lineNumber: 237,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/Blog.jsx",
                        lineNumber: 235,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 233,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Blog.jsx",
        lineNumber: 149,
        columnNumber: 5
    }, this);
}
function BlogPage({ page }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "app-shell",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Header, {}, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 250,
                columnNumber: 7
            }, this),
            page.type === "blog" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(BlogIndex, {
                page: page
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 251,
                columnNumber: 32
            }, this),
            page.type === "bloglang" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(LangHub, {
                page: page
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 252,
                columnNumber: 36
            }, this),
            page.type === "article" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Article, {
                post: page.post
            }, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 253,
                columnNumber: 35
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Footer$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/Blog.jsx",
                lineNumber: 254,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Blog.jsx",
        lineNumber: 249,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/CropTool.jsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/CropTool.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/CropTool.jsx", "default");
}),
"[project]/src/CropTool.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$CropTool$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/CropTool.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$CropTool$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/Faq.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FaqAccordion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Rich$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/Rich.jsx [app-rsc] (ecmascript) <locals>");
;
;
function FaqAccordion({ items, id }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "faq-acc",
        id: id,
        children: items.map(({ q, a, lang })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                className: "faq-item",
                lang: lang,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            children: q
                        }, void 0, false, {
                            fileName: "[project]/src/Faq.jsx",
                            lineNumber: 12,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/Faq.jsx",
                        lineNumber: 11,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "faq-body",
                        children: a.split("\n\n").map((para, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Rich$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"], {
                                    text: para
                                }, void 0, false, {
                                    fileName: "[project]/src/Faq.jsx",
                                    lineNumber: 17,
                                    columnNumber: 17
                                }, this)
                            }, i, false, {
                                fileName: "[project]/src/Faq.jsx",
                                lineNumber: 16,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/Faq.jsx",
                        lineNumber: 14,
                        columnNumber: 11
                    }, this)
                ]
            }, q, true, {
                fileName: "[project]/src/Faq.jsx",
                lineNumber: 10,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/Faq.jsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/Figures.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CropFigure
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
;
// Small explanatory illustrations for the guides. They show where the crop falls on a page; they are not real labels.
// Proportions follow the layouts the detector is built for (A4 page, label near the top, invoice below).
const LAYOUTS = {
    meesho: {
        x: 0.02,
        y: 0.015,
        w: 0.96,
        h: 0.4
    },
    flipkart: {
        x: 0.317,
        y: 0.03,
        w: 0.366,
        h: 0.425
    }
};
function CropFigure({ kind, alt, caption }) {
    const L = LAYOUTS[kind];
    const W = 119;
    const H = 168;
    const id = `fig-${kind}`;
    // The output box is the label drawn at a size that keeps its text inside it.
    const k = Math.min(1.5, 84 / (L.w * W));
    const out = {
        w: L.w * W * k,
        h: L.h * H * k
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
        className: "crop-fig",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 300 198",
                role: "img",
                "aria-labelledby": `${id}-t`,
                focusable: "false",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("title", {
                        id: `${id}-t`,
                        children: alt
                    }, void 0, false, {
                        fileName: "[project]/src/Figures.jsx",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        transform: "translate(14 11)",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                width: W,
                                height: H,
                                rx: "3",
                                className: "fig-page"
                            }, void 0, false, {
                                fileName: "[project]/src/Figures.jsx",
                                lineNumber: 21,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: L.x * W,
                                y: L.y * H,
                                width: L.w * W,
                                height: L.h * H,
                                className: "fig-label"
                            }, void 0, false, {
                                fileName: "[project]/src/Figures.jsx",
                                lineNumber: 22,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                x: (L.x + L.w / 2) * W,
                                y: (L.y + L.h / 2) * H + 3,
                                textAnchor: "middle",
                                className: "fig-text",
                                children: "Label"
                            }, void 0, false, {
                                fileName: "[project]/src/Figures.jsx",
                                lineNumber: 23,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: 5,
                                y: (L.y + L.h) * H + 8,
                                width: W - 10,
                                height: H - (L.y + L.h) * H - 16,
                                className: "fig-invoice"
                            }, void 0, false, {
                                fileName: "[project]/src/Figures.jsx",
                                lineNumber: 24,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                x: W / 2,
                                y: (L.y + L.h) * H + (H - (L.y + L.h) * H) / 2 + 3,
                                textAnchor: "middle",
                                className: "fig-text muted-text",
                                children: "Invoice"
                            }, void 0, false, {
                                fileName: "[project]/src/Figures.jsx",
                                lineNumber: 25,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Figures.jsx",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M146 95h34m-8-7 8 7-8 7",
                        className: "fig-arrow"
                    }, void 0, false, {
                        fileName: "[project]/src/Figures.jsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        transform: `translate(${200 + (80 - out.w) / 2} ${95 - out.h / 2})`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                width: out.w,
                                height: out.h,
                                className: "fig-label"
                            }, void 0, false, {
                                fileName: "[project]/src/Figures.jsx",
                                lineNumber: 29,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                x: out.w / 2,
                                y: out.h / 2 + 3,
                                textAnchor: "middle",
                                className: "fig-text",
                                children: "Label only"
                            }, void 0, false, {
                                fileName: "[project]/src/Figures.jsx",
                                lineNumber: 30,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Figures.jsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                        x: "14",
                        y: "195",
                        className: "fig-cap",
                        children: "Original A4 page"
                    }, void 0, false, {
                        fileName: "[project]/src/Figures.jsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                        x: "240",
                        y: "195",
                        textAnchor: "middle",
                        className: "fig-cap",
                        children: "Output"
                    }, void 0, false, {
                        fileName: "[project]/src/Figures.jsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Figures.jsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                children: caption
            }, void 0, false, {
                fileName: "[project]/src/Figures.jsx",
                lineNumber: 35,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Figures.jsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/Footer.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/site.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$footerData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/footerData.js [app-rsc] (ecmascript)");
;
;
;
// Same "layers" mark as the navbar logo in App.jsx.
function LogoMark({ size = 18 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m12 3 9 5-9 5-9-5 9-5Z"
            }, void 0, false, {
                fileName: "[project]/src/Footer.jsx",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m3 12 9 5 9-5M3 16l9 5 9-5"
            }, void 0, false, {
                fileName: "[project]/src/Footer.jsx",
                lineNumber: 9,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Footer.jsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
function LinkList({ items }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
        className: "footer-links",
        children: items.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: l.href,
                    children: l.label
                }, void 0, false, {
                    fileName: "[project]/src/Footer.jsx",
                    lineNumber: 19,
                    columnNumber: 11
                }, this)
            }, l.href, false, {
                fileName: "[project]/src/Footer.jsx",
                lineNumber: 18,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/Footer.jsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
function Footer() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "site-footer",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "footer-grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "footer-brand",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                className: "brand",
                                href: "/",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "brand-mark",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(LogoMark, {}, void 0, false, {
                                            fileName: "[project]/src/Footer.jsx",
                                            lineNumber: 33,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/Footer.jsx",
                                        lineNumber: 32,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_NAME"]
                                    }, void 0, false, {
                                        fileName: "[project]/src/Footer.jsx",
                                        lineNumber: 35,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/Footer.jsx",
                                lineNumber: 31,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Free shipping label cropper for Meesho and Flipkart sellers. Crop PDF labels for 4x6 thermal printing in your browser, with no signup and no upload."
                            }, void 0, false, {
                                fileName: "[project]/src/Footer.jsx",
                                lineNumber: 37,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                className: "button-primary footer-cta",
                                href: "/#label-tool",
                                children: "Crop a label free"
                            }, void 0, false, {
                                fileName: "[project]/src/Footer.jsx",
                                lineNumber: 38,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Footer.jsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "footer-col",
                        "aria-labelledby": "footer-tools",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "footer-tools",
                                children: "Cropper Tools"
                            }, void 0, false, {
                                fileName: "[project]/src/Footer.jsx",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(LinkList, {
                                items: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$footerData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TOOL_LINKS"]
                            }, void 0, false, {
                                fileName: "[project]/src/Footer.jsx",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Footer.jsx",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "footer-col",
                        "aria-labelledby": "footer-company",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "footer-company",
                                children: "Company"
                            }, void 0, false, {
                                fileName: "[project]/src/Footer.jsx",
                                lineNumber: 49,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(LinkList, {
                                items: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$footerData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["COMPANY_LINKS"]
                            }, void 0, false, {
                                fileName: "[project]/src/Footer.jsx",
                                lineNumber: 50,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Footer.jsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "footer-col",
                        "aria-labelledby": "footer-extra",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "footer-extra",
                                children: "Support"
                            }, void 0, false, {
                                fileName: "[project]/src/Footer.jsx",
                                lineNumber: 54,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "footer-links",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$footerData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTACT"].email}`,
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$footerData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTACT"].email
                                    }, void 0, false, {
                                        fileName: "[project]/src/Footer.jsx",
                                        lineNumber: 57,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/Footer.jsx",
                                    lineNumber: 56,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/Footer.jsx",
                                lineNumber: 55,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Footer.jsx",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Footer.jsx",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "footer-bottom",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "© 2026 ",
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE_NAME"],
                            ". All Rights Reserved."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/Footer.jsx",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "footer-bottom-end",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$footerData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LEGAL_LINKS"].length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            "aria-label": "Legal",
                            children: [
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$footerData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LEGAL_LINKS"].map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: l.href,
                                        children: l.label
                                    }, l.href, false, {
                                        fileName: "[project]/src/Footer.jsx",
                                        lineNumber: 69,
                                        columnNumber: 17
                                    }, this)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$footerData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTACT"].email}`,
                                    children: "Support"
                                }, void 0, false, {
                                    fileName: "[project]/src/Footer.jsx",
                                    lineNumber: 73,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/Footer.jsx",
                            lineNumber: 67,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/Footer.jsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/Footer.jsx",
                lineNumber: 63,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/Footer.jsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/Icon.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Icon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
;
function Icon({ name, size = 20 }) {
    const base = {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": true
    };
    const shapes = {
        upload: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 16V4m-5 5 5-5 5 5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"
        }, void 0, false, {
            fileName: "[project]/src/Icon.jsx",
            lineNumber: 14,
            columnNumber: 13
        }, this),
        file: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5"
        }, void 0, false, {
            fileName: "[project]/src/Icon.jsx",
            lineNumber: 15,
            columnNumber: 11
        }, this),
        check: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m5 12 4 4L19 6"
        }, void 0, false, {
            fileName: "[project]/src/Icon.jsx",
            lineNumber: 16,
            columnNumber: 12
        }, this),
        close: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m18 6-12 12M6 6l12 12"
        }, void 0, false, {
            fileName: "[project]/src/Icon.jsx",
            lineNumber: 17,
            columnNumber: 12
        }, this),
        shield: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"
                }, void 0, false, {
                    fileName: "[project]/src/Icon.jsx",
                    lineNumber: 20,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "m9 12 2 2 4-4"
                }, void 0, false, {
                    fileName: "[project]/src/Icon.jsx",
                    lineNumber: 21,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/Icon.jsx",
            lineNumber: 19,
            columnNumber: 7
        }, this),
        layers: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "m12 3 9 5-9 5-9-5 9-5Z"
                }, void 0, false, {
                    fileName: "[project]/src/Icon.jsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "m3 12 9 5 9-5M3 16l9 5 9-5"
                }, void 0, false, {
                    fileName: "[project]/src/Icon.jsx",
                    lineNumber: 27,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/Icon.jsx",
            lineNumber: 25,
            columnNumber: 7
        }, this),
        spark: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"
                }, void 0, false, {
                    fileName: "[project]/src/Icon.jsx",
                    lineNumber: 32,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"
                }, void 0, false, {
                    fileName: "[project]/src/Icon.jsx",
                    lineNumber: 33,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/Icon.jsx",
            lineNumber: 31,
            columnNumber: 7
        }, this),
        arrow: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M5 12h14m-6-6 6 6-6 6"
        }, void 0, false, {
            fileName: "[project]/src/Icon.jsx",
            lineNumber: 36,
            columnNumber: 12
        }, this),
        scissors: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "6",
                    cy: "6",
                    r: "3"
                }, void 0, false, {
                    fileName: "[project]/src/Icon.jsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "6",
                    cy: "18",
                    r: "3"
                }, void 0, false, {
                    fileName: "[project]/src/Icon.jsx",
                    lineNumber: 40,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "m8.1 8.1 11.9 11.9M8.1 15.9 20 4"
                }, void 0, false, {
                    fileName: "[project]/src/Icon.jsx",
                    lineNumber: 41,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/Icon.jsx",
            lineNumber: 38,
            columnNumber: 7
        }, this),
        bolt: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M13 2 4 14h7l-1 8 9-12h-7l1-8Z"
        }, void 0, false, {
            fileName: "[project]/src/Icon.jsx",
            lineNumber: 44,
            columnNumber: 11
        }, this),
        printer: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"
                }, void 0, false, {
                    fileName: "[project]/src/Icon.jsx",
                    lineNumber: 47,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M6 14h12v7H6z"
                }, void 0, false, {
                    fileName: "[project]/src/Icon.jsx",
                    lineNumber: 48,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/Icon.jsx",
            lineNumber: 46,
            columnNumber: 7
        }, this),
        grid: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "3",
                    y: "3",
                    width: "7",
                    height: "7",
                    rx: "1.5"
                }, void 0, false, {
                    fileName: "[project]/src/Icon.jsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "14",
                    y: "3",
                    width: "7",
                    height: "7",
                    rx: "1.5"
                }, void 0, false, {
                    fileName: "[project]/src/Icon.jsx",
                    lineNumber: 54,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "3",
                    y: "14",
                    width: "7",
                    height: "7",
                    rx: "1.5"
                }, void 0, false, {
                    fileName: "[project]/src/Icon.jsx",
                    lineNumber: 55,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "14",
                    y: "14",
                    width: "7",
                    height: "7",
                    rx: "1.5"
                }, void 0, false, {
                    fileName: "[project]/src/Icon.jsx",
                    lineNumber: 56,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/Icon.jsx",
            lineNumber: 52,
            columnNumber: 7
        }, this),
        folder: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"
        }, void 0, false, {
            fileName: "[project]/src/Icon.jsx",
            lineNumber: 59,
            columnNumber: 13
        }, this),
        trash: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"
        }, void 0, false, {
            fileName: "[project]/src/Icon.jsx",
            lineNumber: 60,
            columnNumber: 12
        }, this),
        moon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z"
        }, void 0, false, {
            fileName: "[project]/src/Icon.jsx",
            lineNumber: 61,
            columnNumber: 11
        }, this),
        download: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 4v12m-5-5 5 5 5-5M4 20h16"
        }, void 0, false, {
            fileName: "[project]/src/Icon.jsx",
            lineNumber: 62,
            columnNumber: 15
        }, this),
        refresh: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M20 11a8 8 0 0 0-14-4L4 9m0-5v5h5M4 13a8 8 0 0 0 14 4l2-2m0 5v-5h-5"
        }, void 0, false, {
            fileName: "[project]/src/Icon.jsx",
            lineNumber: 64,
            columnNumber: 7
        }, this),
        chevron: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m6 9 6 6 6-6"
        }, void 0, false, {
            fileName: "[project]/src/Icon.jsx",
            lineNumber: 66,
            columnNumber: 14
        }, this)
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base,
        children: shapes[name]
    }, void 0, false, {
        fileName: "[project]/src/Icon.jsx",
        lineNumber: 68,
        columnNumber: 10
    }, this);
}
}),
"[project]/src/LegalPage.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LegalPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$footerData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/footerData.js [app-rsc] (ecmascript)");
;
;
const privacySections = [
    {
        id: "introduction",
        title: "Introduction",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "This Privacy Policy explains how Croplabelfree handles information when you visit croplabelfree.online or use its free online PDF shipping label cropping tool. The site does not require an account. This policy describes the current service; it is not a statement that every applicable legal requirement has been independently certified."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 8,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "pdf-files",
        title: "PDF Files and Local Processing",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "The PDF cropping tool reads, previews, and crops selected PDF files in your browser using code running on your device. Uploaded PDFs and cropped output files are not uploaded to or stored on Croplabelfree application servers. Your browser may keep a file available in memory while you use the tool; you control whether and where a generated file is downloaded. This describes the application’s processing and does not cover activity by your browser, device, network, or other software."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 21,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "information-we-collect",
        title: "Information We Collect",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "Croplabelfree does not require registration and has no account or contact form. The application does not intentionally collect personal information through registration or forms. Information you choose to send by email will be handled to respond to you. Technical information may also be handled by the hosting infrastructure described below."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 36,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "google-analytics",
        title: "Google Analytics 4",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "Croplabelfree uses Google Analytics 4 (GA4) to understand page views and visitor traffic. GA4 may automatically process information such as page addresses and titles, referrer information, usage events, browser and device attributes, language, approximate location, and online identifiers or cookie-related data, depending on its configuration. Google states that GA4 does not log or store IP addresses, though network information may be used to derive approximate location. Google Analytics data retention follows the settings configured for the analytics account. Google handles analytics information under its own terms and privacy disclosures."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 49,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "cookies-and-local-storage",
        title: "Cookies and Local Storage",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: [
                "The site stores your light or dark theme preference in your browser’s local storage under the key ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                    children: "lc-theme"
                }, void 0, false, {
                    fileName: "[project]/src/LegalPage.jsx",
                    lineNumber: 69,
                    columnNumber: 37
                }, ("TURBOPACK compile-time value", void 0)),
                ". This preference is not used by the application to identify you and remains until you or your browser clear it. The GA4 integration may use cookies or similar online identifiers for analytics. You can manage or delete browser cookies through your browser settings; blocking them may affect analytics. Hosting infrastructure or other services may handle their own technical storage or identifiers."
            ]
        }, void 0, true, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 67,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "third-party-services",
        title: "Third-Party Services",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "Croplabelfree uses Hostinger for website hosting. The site’s font files are hosted locally with the website rather than requested from Google Fonts. The PDF processing libraries run in your browser. Google Analytics 4 is used to measure website usage. These third parties operate under their own terms and privacy practices; Croplabelfree does not control their independent processing."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 83,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "hosting-and-server-logs",
        title: "Hosting and Server Logs",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "Hostinger may handle technical connection information in infrastructure-level server logs to deliver, secure, and troubleshoot the site. Such information may include an IP address, request time, requested resource, browser or device details, referrer, and response status. Hostinger’s applicable terms and privacy information describe its handling of hosting data."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 97,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "storage-and-retention",
        title: "Data Storage and Retention",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "Croplabelfree does not store your source or cropped PDF files on its application servers. The theme preference remains in local storage until cleared. Infrastructure logs may be retained by Hostinger under its settings and retention practices. GA4 analytics data is retained according to the settings configured for the analytics account."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 111,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "data-security",
        title: "Data Security",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "Processing PDFs in your browser avoids sending those files to Croplabelfree’s application servers. We use reasonable measures for operating the website, but no website, device, or transmission method can be guaranteed completely secure. Keep your device and browser up-to-date and use the service on a device and network you trust."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 124,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "privacy-rights",
        title: "User Privacy Rights",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: [
                "Depending on the applicable law and circumstances, you may be entitled to request information about, correction or erasure of, or withdrawal of consent for personal data. You may send a request to",
                " ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$footerData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTACT"].email}?subject=Privacy%20request`,
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$footerData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTACT"].email
                }, void 0, false, {
                    fileName: "[project]/src/LegalPage.jsx",
                    lineNumber: 141,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                ". Please describe your request and include enough information for us to understand it; do not email PDF files or sensitive identity documents unless genuinely necessary. We may ask for proportionate information to verify a request and will respond in accordance with applicable Indian data-protection law, including the Digital Personal Data Protection Act, 2023 and rules in force, where applicable. Some requests may be limited by legal requirements or the fact that the application does not hold the requested data."
            ]
        }, void 0, true, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 137,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "childrens-privacy",
        title: "Children’s Privacy",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "The website is a general-purpose tool and is not designed to solicit personal information from children. Do not send personal information about a child by email unless you are their parent or lawful guardian and have a lawful reason to do so. Contact us if you believe a child’s personal information was provided to us."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 159,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "advertising",
        title: "Future Advertising and AdSense",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "The current application does not configure Google AdSense. Advertising or AdSense may be considered in the future. If introduced, relevant disclosures and any required choices or consent will be provided as required by applicable law and the service’s configuration."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 172,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "external-websites",
        title: "External Websites",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "The site may link to external websites or services. Their content, security, and privacy practices are controlled by their respective operators, not Croplabelfree. Review their policies before sharing information with them."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 184,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "policy-changes",
        title: "Changes to This Privacy Policy",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "We may revise this policy when the service or applicable requirements change. The latest version will be posted on this page with an updated date. Continued use after a change does not remove any rights you have under applicable law."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 196,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "privacy-contact",
        title: "Contact Us",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: [
                "For questions or privacy requests, email",
                " ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$footerData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTACT"].email}`,
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$footerData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTACT"].email
                }, void 0, false, {
                    fileName: "[project]/src/LegalPage.jsx",
                    lineNumber: 210,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                "."
            ]
        }, void 0, true, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 208,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }
];
const termsSections = [
    {
        id: "introduction-and-acceptance",
        title: "Introduction and Acceptance",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "Croplabelfree is a free online PDF shipping label cropping tool. These Terms & Conditions apply when you access or use croplabelfree.online. By using the website, you agree to these terms. If you do not agree, do not use the website."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 221,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "eligibility-and-access",
        title: "Eligibility and Website Access",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "Anyone may access the website without registration, subject to applicable law and these terms. You are responsible for ensuring that your use is lawful where you are located and for having a compatible browser, device, and internet connection."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 233,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "permitted-usage",
        title: "Permitted Website Usage",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "You may use the PDF cropping service for personal or commercial purposes. You may use it only in a lawful manner and in accordance with these terms."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 245,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "free-services",
        title: "Free Services and Future Paid Features",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "The PDF cropping service is currently free. No paid subscription or payment arrangement is currently offered, and there is no current refund policy because no paid features are offered. We may introduce paid features in the future; any price and applicable terms will be shown before you choose to purchase them. No fixed daily processing limit or maximum PDF size is promised. Actual limits may depend on your browser, device, available memory, or other technical conditions."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 256,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "pdf-processing-and-accuracy",
        title: "PDF Processing and Accuracy",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "PDF files are processed in your browser and are not uploaded to Croplabelfree application servers. Cropping and label detection are provided on a best-effort basis. Results can vary with file quality, layout, and device capabilities; we do not guarantee that every crop will be accurate or suitable for printing. Review each result, including addresses and barcodes, before use."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 271,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "user-responsibilities",
        title: "User Responsibilities",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "You are responsible for the PDFs you select and must have the rights and authority needed to process them. Keep your own backup of each original document. Check the generated PDF before printing, shipping, or relying on it, and protect any personal or confidential information contained in your documents."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 285,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "prohibited-activities",
        title: "Prohibited Activities",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "You must not use the website for illegal activity, infringe another person’s rights, interfere with its security or operation, attempt unauthorized access, introduce harmful code, or misuse the service. Automated bots, scraping, and excessive automated requests are prohibited unless we have expressly authorized them in writing."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 298,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "pdf-ownership",
        title: "PDF Ownership and Intellectual Property",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "You retain ownership of the PDFs and other content you provide. These terms do not transfer ownership to Croplabelfree. You authorize the browser-based tool to access and process your selected files only as needed to provide the cropping operation you request."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 311,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "website-intellectual-property",
        title: "Website Code, Design and Branding",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "The website’s original code, design, and Croplabelfree branding belong to Croplabelfree or its licensors and are protected by applicable intellectual-property laws. Without permission, you must not copy, redistribute, or create a duplicate website using proprietary website code, design, or branding. This does not restrict rights that applicable law does not allow us to restrict."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 323,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "availability-and-changes",
        title: "Service Availability and Modifications",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "We aim to keep the website reasonably available, but access may be interrupted by maintenance, technical issues, or circumstances beyond our control. We do not promise permanent availability or 100% uptime. We may update, change, or discontinue parts of the service where reasonably necessary."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 337,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "warranties",
        title: "Disclaimer of Warranties",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "To the extent permitted by applicable law, the website and service are provided on an “as available” and best-effort basis, without a guarantee that they will be uninterrupted, error-free, or suitable for every purpose. Nothing in these terms excludes a warranty or protection that cannot lawfully be excluded."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 350,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "limitation-of-liability",
        title: "Limitation of Liability",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "To the extent permitted by applicable law, Croplabelfree will not be responsible for indirect or consequential loss arising from use of or inability to use the service. Nothing in these terms limits liability where it cannot be limited under applicable law, or affects rights that cannot lawfully be waived. You remain responsible for keeping original files and checking cropped output before relying on it."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 363,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "third-party-services",
        title: "Third-Party Services",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "The website may rely on third-party hosting, infrastructure, or services. Those providers operate independently and their own terms and policies apply to their services. Croplabelfree is an independent tool and is not officially affiliated with Meesho, Flipkart, or any other marketplace. Marketplace names and marks belong to their respective owners."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 377,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "suspension-and-termination",
        title: "Suspension and Termination",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "We may restrict or terminate access where legally justified or reasonably necessary to address serious misuse, protect the service or others, or comply with a legal requirement."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 391,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "changes-to-terms",
        title: "Changes to These Terms",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "We may update these terms as the website or applicable requirements change. The current version will be posted on this page. Your use of the website after updated terms are posted is subject to those terms, to the extent permitted by applicable law."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 402,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "governing-law",
        title: "Governing Law and Jurisdiction",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "These terms are governed by the laws of India. Subject to any mandatory legal protections or rules on jurisdiction, disputes will be subject to the jurisdiction of the competent courts in India."
        }, void 0, false, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 414,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "terms-contact",
        title: "Contact Information",
        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: [
                "For questions about these terms, email",
                " ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$footerData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTACT"].email}`,
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$footerData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CONTACT"].email
                }, void 0, false, {
                    fileName: "[project]/src/LegalPage.jsx",
                    lineNumber: 427,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                "."
            ]
        }, void 0, true, {
            fileName: "[project]/src/LegalPage.jsx",
            lineNumber: 425,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }
];
function LegalDocument({ page, sections, contentsLabel }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "info legal-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                children: page.h1
            }, void 0, false, {
                fileName: "[project]/src/LegalPage.jsx",
                lineNumber: 436,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "legal-updated",
                children: "Last updated: 5 November 2026"
            }, void 0, false, {
                fileName: "[project]/src/LegalPage.jsx",
                lineNumber: 437,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "legal-toc",
                "aria-label": contentsLabel,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "On this page"
                    }, void 0, false, {
                        fileName: "[project]/src/LegalPage.jsx",
                        lineNumber: 439,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                        children: sections.map(({ id, title })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: `#${id}`,
                                    children: title
                                }, void 0, false, {
                                    fileName: "[project]/src/LegalPage.jsx",
                                    lineNumber: 443,
                                    columnNumber: 15
                                }, this)
                            }, id, false, {
                                fileName: "[project]/src/LegalPage.jsx",
                                lineNumber: 442,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/LegalPage.jsx",
                        lineNumber: 440,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/LegalPage.jsx",
                lineNumber: 438,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "legal-sections",
                children: sections.map(({ id, title, content })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: id,
                        "aria-labelledby": `${id}-heading`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: `${id}-heading`,
                                children: title
                            }, void 0, false, {
                                fileName: "[project]/src/LegalPage.jsx",
                                lineNumber: 451,
                                columnNumber: 13
                            }, this),
                            content
                        ]
                    }, id, true, {
                        fileName: "[project]/src/LegalPage.jsx",
                        lineNumber: 450,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/LegalPage.jsx",
                lineNumber: 448,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "legal-related",
                children: [
                    "See also our",
                    " ",
                    page.type === "privacy" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "/terms",
                        children: "Terms & Conditions"
                    }, void 0, false, {
                        fileName: "[project]/src/LegalPage.jsx",
                        lineNumber: 459,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "/privacy",
                        children: "Privacy Policy"
                    }, void 0, false, {
                        fileName: "[project]/src/LegalPage.jsx",
                        lineNumber: 461,
                        columnNumber: 11
                    }, this),
                    "."
                ]
            }, void 0, true, {
                fileName: "[project]/src/LegalPage.jsx",
                lineNumber: 456,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/LegalPage.jsx",
        lineNumber: 435,
        columnNumber: 5
    }, this);
}
function LegalPage({ page }) {
    const isPrivacy = page.type === "privacy";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(LegalDocument, {
        page: page,
        sections: isPrivacy ? privacySections : termsSections,
        contentsLabel: isPrivacy ? "Privacy Policy contents" : "Terms and Conditions contents"
    }, void 0, false, {
        fileName: "[project]/src/LegalPage.jsx",
        lineNumber: 472,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/Rich.jsx [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Rich
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/text.js [app-rsc] (ecmascript)");
;
;
;
function Rich({ text }) {
    return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i)=>{
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        return m ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
            href: m[2],
            children: m[1]
        }, i, false, {
            fileName: "[project]/src/Rich.jsx",
            lineNumber: 10,
            columnNumber: 7
        }, this) : part;
    });
}
}),
"[project]/src/SeoPageContent.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SeoPageContent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/platforms.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$faqData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/faqData.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Faq$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/Faq.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guideLinks$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/guideLinks.js [app-rsc] (ecmascript)");
;
;
;
;
;
function PageLink({ href, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        href: href,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/SeoPageContent.jsx",
        lineNumber: 7,
        columnNumber: 10
    }, this);
}
function MarketplaceContent({ platform }) {
    const { name, auto } = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PLATFORMS"][platform];
    const isMeesho = platform === "meesho";
    const guideHref = "/how-to-crop-shipping-labels";
    const others = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PLATFORM_ORDER"].filter((p)=>p !== platform);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "info landing-copy",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "market-how",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "market-how",
                        children: [
                            "How to crop a ",
                            name,
                            " shipping label PDF"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 18,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    "Choose ",
                                    name,
                                    " above, then select one or more unlocked ",
                                    name,
                                    " label PDFs from your seller panel."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/SeoPageContent.jsx",
                                lineNumber: 20,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: auto ? "Leave automatic detection on to look for the supported label layout on each page." : `Open Advanced crop settings and set Left, Top, Width and Height as a percentage of the page so the box covers only the ${name} label.`
                            }, void 0, false, {
                                fileName: "[project]/src/SeoPageContent.jsx",
                                lineNumber: 24,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: "Choose “Group labels by SKU” if you want the resulting pages sorted by the SKU text the tool can read."
                            }, void 0, false, {
                                fileName: "[project]/src/SeoPageContent.jsx",
                                lineNumber: 29,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: "Select “Crop labels”, review the generated PDF in the preview, then download it."
                            }, void 0, false, {
                                fileName: "[project]/src/SeoPageContent.jsx",
                                lineNumber: 33,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/SeoPageContent.jsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "market-detection",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "market-detection",
                        children: auto ? "Detection, invoice area, and manual adjustment" : "Manual crop area"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    isMeesho ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "The Meesho detector looks for text such as “Customer Address” and “Product Details” and uses the “TAX INVOICE” heading, when present, to locate the lower edge of the label. The crop output keeps the detected label area and leaves the invoice below it out. If a page is not detected, the tool uses its fallback crop area; open “Advanced crop settings” to adjust that area and check the page in the preview."
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 45,
                        columnNumber: 11
                    }, this) : auto ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "The Flipkart detector uses the “Not for resale” text anchor to locate the supported label area. The crop output contains that label area and does not include the invoice beneath it. If a page is not detected, the tool uses its fallback crop area; open “Advanced crop settings” to adjust that area and check the page in the preview."
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 55,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Automatic detection is built for the Flipkart and Meesho layouts and does not cover ",
                            name,
                            " yet. For ",
                            name,
                            ", the crop box starts as the full page: open “Advanced crop settings”, enter the Left, Top, Width and Height of the label, crop, and check the preview. The same box is used on every page, so it suits PDFs where the labels sit in the same place. Always check a few pages before printing a batch."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 63,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "The tool processes one selected marketplace format per run, and reads PDF text for SKU grouping, so scanned or screenshot PDFs may show UNKNOWN in the picklist."
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 72,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/SeoPageContent.jsx",
                lineNumber: 40,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "market-printing",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "market-printing",
                        children: "Preview and print the cropped PDF"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 80,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "The output keeps each crop at the cropped area’s page size. In the print dialog, choose the matching label stock, such as 4 × 6 inch (100 × 150 mm), and check scaling. Print a sample page and confirm the barcode is readable before printing a full batch."
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "For the full walkthrough, see",
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(PageLink, {
                                href: guideHref,
                                children: "how to crop and check a shipping label PDF"
                            }, void 0, false, {
                                fileName: "[project]/src/SeoPageContent.jsx",
                                lineNumber: 89,
                                columnNumber: 11
                            }, this),
                            ". Also see:",
                            " ",
                            others.map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        i > 0 && ", ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(PageLink, {
                                            href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PLATFORMS"][p].path,
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PLATFORMS"][p].name
                                        }, void 0, false, {
                                            fileName: "[project]/src/SeoPageContent.jsx",
                                            lineNumber: 96,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, p, true, {
                                    fileName: "[project]/src/SeoPageContent.jsx",
                                    lineNumber: 94,
                                    columnNumber: 13
                                }, this)),
                            "."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/SeoPageContent.jsx",
                lineNumber: 79,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "market-guides",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "market-guides",
                        children: [
                            name,
                            " label guides"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 104,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        children: [
                            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guideLinks$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GUIDE_LINKS"][platform],
                            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guideLinks$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GUIDE_LINKS"].general
                        ].map(([t, h])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(PageLink, {
                                    href: h,
                                    children: t
                                }, void 0, false, {
                                    fileName: "[project]/src/SeoPageContent.jsx",
                                    lineNumber: 108,
                                    columnNumber: 15
                                }, this)
                            }, h, false, {
                                fileName: "[project]/src/SeoPageContent.jsx",
                                lineNumber: 107,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 105,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/SeoPageContent.jsx",
                lineNumber: 103,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "faq",
                "aria-labelledby": "market-faq",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "market-faq",
                        children: [
                            name,
                            " label cropper questions"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Faq$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        items: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$faqData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["marketFaq"])(platform)
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/SeoPageContent.jsx",
                lineNumber: 114,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/SeoPageContent.jsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
function TutorialContent() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "info landing-copy",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "tutorial-steps",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "tutorial-steps",
                        children: "Steps to crop a supported label PDF"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 126,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: "Select your marketplace in the tool (Meesho or Flipkart). Process one marketplace format per run."
                            }, void 0, false, {
                                fileName: "[project]/src/SeoPageContent.jsx",
                                lineNumber: 128,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: "Choose one or more unlocked label PDFs downloaded from that seller panel."
                            }, void 0, false, {
                                fileName: "[project]/src/SeoPageContent.jsx",
                                lineNumber: 132,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: "For Meesho and Flipkart keep automatic detection enabled. To override detection, set the manual crop area in Advanced crop settings."
                            }, void 0, false, {
                                fileName: "[project]/src/SeoPageContent.jsx",
                                lineNumber: 136,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: "Optionally group labels by SKU, then select “Crop labels”."
                            }, void 0, false, {
                                fileName: "[project]/src/SeoPageContent.jsx",
                                lineNumber: 141,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: "Open the preview, check the cropped pages, and download the output when it looks right."
                            }, void 0, false, {
                                fileName: "[project]/src/SeoPageContent.jsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 127,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/SeoPageContent.jsx",
                lineNumber: 125,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "tutorial-check",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "tutorial-check",
                        children: "Check the crop before printing"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 150,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "If the result says some pages were undetected, those pages use the fallback crop area. Expand “Advanced crop settings” to change the left, top, width, and height values as percentages of the page, then crop again and inspect the preview. The same manual area applies to each page that uses the fallback."
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 151,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Use the print dialog’s paper size to match the label stock. The cropped pages retain the label’s detected size; they are not automatically laid out as multiple labels on an A4 sheet. Print one sample and check that its address and barcode are visible and correctly scaled."
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 158,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/SeoPageContent.jsx",
                lineNumber: 149,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "tutorial-troubleshooting",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "tutorial-troubleshooting",
                        children: "Troubleshooting"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 168,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "The PDF cannot be read"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 169,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "The app expects an unlocked PDF. If it is password protected, export or unlock a copy using a method you trust, then select that copy."
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 170,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "A page is cropped in the wrong place"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 174,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Confirm the selected marketplace, leave detection on for supported layouts, and inspect the undetected count. Adjust the fallback crop area if the layout has changed. Separate Meesho and Flipkart files into different runs."
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 175,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "The SKU list shows UNKNOWN"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 181,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "The app reads SKU text from supported label content. If it cannot find a recognizable SKU in the PDF text, the label can still be cropped, but the picklist may show UNKNOWN for it."
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 182,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "The printed label looks too small or clipped"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 187,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Choose the appropriate paper size and check the scale setting in the print dialog. Review the downloaded PDF page size and print a sample before running a batch."
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 188,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/SeoPageContent.jsx",
                lineNumber: 167,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "tutorial-links",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "tutorial-links",
                        children: "Choose a marketplace guide"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 196,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(PageLink, {
                                    href: "/meesho-label-cropper",
                                    children: "Meesho label cropper instructions and FAQs"
                                }, void 0, false, {
                                    fileName: "[project]/src/SeoPageContent.jsx",
                                    lineNumber: 199,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/SeoPageContent.jsx",
                                lineNumber: 198,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(PageLink, {
                                    href: "/flipkart-label-cropper",
                                    children: "Flipkart label cropper instructions and FAQs"
                                }, void 0, false, {
                                    fileName: "[project]/src/SeoPageContent.jsx",
                                    lineNumber: 204,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/SeoPageContent.jsx",
                                lineNumber: 203,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 197,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "PDF processing takes place in your browser; the app does not upload selected PDF contents to its server."
                    }, void 0, false, {
                        fileName: "[project]/src/SeoPageContent.jsx",
                        lineNumber: 209,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/SeoPageContent.jsx",
                lineNumber: 195,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/SeoPageContent.jsx",
        lineNumber: 124,
        columnNumber: 5
    }, this);
}
function SeoPageContent({ page }) {
    if (page.type === "tutorial") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(TutorialContent, {}, void 0, false, {
        fileName: "[project]/src/SeoPageContent.jsx",
        lineNumber: 219,
        columnNumber: 40
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(MarketplaceContent, {
        platform: page.platform
    }, void 0, false, {
        fileName: "[project]/src/SeoPageContent.jsx",
        lineNumber: 220,
        columnNumber: 10
    }, this);
}
}),
"[project]/src/SeoSections.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SeoSections
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$faqData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/faqData.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Faq$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/Faq.jsx [app-rsc] (ecmascript)");
;
;
;
const FEATURES = [
    [
        "Meesho and Flipkart",
        "Built for Meesho and Flipkart shipping label PDFs."
    ],
    [
        "Multiple PDFs",
        "Add several files at once and get one combined PDF."
    ],
    [
        "Automatic label detection",
        "Finds the label position on every Meesho and Flipkart page."
    ],
    [
        "Manual crop adjustment",
        "Fine-tune the crop area if a page needs it."
    ],
    [
        "Group by SKU",
        "Sort labels by SKU to speed up packing."
    ],
    [
        "PDF preview",
        "Check the cropped labels before you print."
    ],
    [
        "Download cropped PDF",
        "Save the result as a single PDF file."
    ],
    [
        "Copy picklist",
        "Copy the SKU and quantity list to your clipboard."
    ],
    [
        "Private by design",
        "Processed in your browser, never uploaded."
    ]
];
function SeoSections() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "info",
                "aria-labelledby": "how-heading",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "how-heading",
                        children: "How the shipping label cropper works"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "This free shipping label cropper trims a marketplace PDF down to just the label. Choose your marketplace, add your label PDFs, and click Crop labels. You get a PDF where every page is only the label, ready for 4x6 (100x150mm) thermal printing."
                    }, void 0, false, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: "Select your marketplace: Meesho or Flipkart."
                            }, void 0, false, {
                                fileName: "[project]/src/SeoSections.jsx",
                                lineNumber: 28,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: "Drop one or more label PDFs from your seller panel."
                            }, void 0, false, {
                                fileName: "[project]/src/SeoSections.jsx",
                                lineNumber: 29,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: "Optionally group labels by SKU, then click Crop labels."
                            }, void 0, false, {
                                fileName: "[project]/src/SeoSections.jsx",
                                lineNumber: 30,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: "Preview the PDF, download it, or copy the SKU picklist."
                            }, void 0, false, {
                                fileName: "[project]/src/SeoSections.jsx",
                                lineNumber: 31,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "Meesho and Flipkart label PDFs"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Use it as a Meesho label cropper or Flipkart label cropper with automatic detection of the label on each page. If detection misses a page, set the crop area in Advanced crop settings and check the preview; that manual area is used as the fallback."
                    }, void 0, false, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "Who this tool is for"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Marketplace sellers preparing orders can combine several supported PDFs, group labels by SKU, and copy a picklist before packing."
                    }, void 0, false, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "Crop a shipping label PDF online"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Choose one platform per run and select unlocked label PDFs downloaded from its seller panel. The tool reads and processes files in your browser; it does not send PDF contents to a Label Cropper server."
                    }, void 0, false, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "4x6 thermal label preparation"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Cropped pages contain only the label, with the original text and barcodes kept sharp. They keep the label’s original size, so set your 4x6 paper size and fit-to-page scaling when you print on a thermal printer."
                    }, void 0, false, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 52,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "Private, browser-based processing"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Your selected PDFs are read and cropped locally in your browser and are not uploaded to a Label Cropper server. The site still has to load in your browser, and your normal network provider or browser may handle connection data under its own policies."
                    }, void 0, false, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/SeoSections.jsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "info",
                "aria-labelledby": "features-heading",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "features-heading",
                        children: "Features"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 68,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "features",
                        children: FEATURES.map(([t, d])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: t
                                    }, void 0, false, {
                                        fileName: "[project]/src/SeoSections.jsx",
                                        lineNumber: 72,
                                        columnNumber: 15
                                    }, this),
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: d
                                    }, void 0, false, {
                                        fileName: "[project]/src/SeoSections.jsx",
                                        lineNumber: 72,
                                        columnNumber: 36
                                    }, this)
                                ]
                            }, t, true, {
                                fileName: "[project]/src/SeoSections.jsx",
                                lineNumber: 71,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/SeoSections.jsx",
                lineNumber: 67,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "info",
                id: "marketplace-guides",
                "aria-labelledby": "platform-guides-heading",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "platform-guides-heading",
                        children: "Marketplace guides"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Choose the guide for the label format you are preparing, or follow the general crop and print walkthrough."
                    }, void 0, false, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 80,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/meesho-label-cropper",
                                    children: "Meesho label cropper: detection, invoice area, and print checks"
                                }, void 0, false, {
                                    fileName: "[project]/src/SeoSections.jsx",
                                    lineNumber: 86,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/SeoSections.jsx",
                                lineNumber: 85,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/flipkart-label-cropper",
                                    children: "Flipkart label cropper: crop and sort by SKU, print checks"
                                }, void 0, false, {
                                    fileName: "[project]/src/SeoSections.jsx",
                                    lineNumber: 91,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/SeoSections.jsx",
                                lineNumber: 90,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/blog/meesho-label-cropper-guide",
                                    children: "Meesho label cropper guide: features, limits, 4x6 and thermal printing"
                                }, void 0, false, {
                                    fileName: "[project]/src/SeoSections.jsx",
                                    lineNumber: 96,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/SeoSections.jsx",
                                lineNumber: 95,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/blog/flipkart-label-cropper-guide",
                                    children: "Flipkart label cropper guide: crop and sort by SKU"
                                }, void 0, false, {
                                    fileName: "[project]/src/SeoSections.jsx",
                                    lineNumber: 101,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/SeoSections.jsx",
                                lineNumber: 100,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/blog/4x6-thermal-label-cropper-guide",
                                    children: "4x6 thermal label cropper: what to look for"
                                }, void 0, false, {
                                    fileName: "[project]/src/SeoSections.jsx",
                                    lineNumber: 106,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/SeoSections.jsx",
                                lineNumber: 105,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/blog/shipping-label-barcode-quality",
                                    children: "Shipping label barcode quality and how to keep it"
                                }, void 0, false, {
                                    fileName: "[project]/src/SeoSections.jsx",
                                    lineNumber: 111,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/SeoSections.jsx",
                                lineNumber: 110,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/blog",
                                    children: "Guides in English, Hinglish, Hindi, Bengali, Marathi, Telugu, Tamil and more"
                                }, void 0, false, {
                                    fileName: "[project]/src/SeoSections.jsx",
                                    lineNumber: 116,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/SeoSections.jsx",
                                lineNumber: 115,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/how-to-crop-shipping-labels",
                                    children: "How to crop and check a shipping label PDF"
                                }, void 0, false, {
                                    fileName: "[project]/src/SeoSections.jsx",
                                    lineNumber: 121,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/SeoSections.jsx",
                                lineNumber: 120,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 84,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/SeoSections.jsx",
                lineNumber: 78,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "info",
                "aria-labelledby": "faq-heading",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "faq-heading",
                        children: "Frequently asked questions"
                    }, void 0, false, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 129,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Faq$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        items: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$faqData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["HOME_FAQ"]
                    }, void 0, false, {
                        fileName: "[project]/src/SeoSections.jsx",
                        lineNumber: 130,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/SeoSections.jsx",
                lineNumber: 128,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/SeoSections.jsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/ThemeToggle.jsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/ThemeToggle.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/ThemeToggle.jsx", "default");
}),
"[project]/src/ThemeToggle.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ThemeToggle$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/ThemeToggle.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ThemeToggle$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/blogPosts.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ALL_POSTS",
    ()=>ALL_POSTS,
    "BLOG_INDEX",
    ()=>BLOG_INDEX,
    "ENGLISH_POSTS",
    ()=>ENGLISH_POSTS,
    "LOCAL_POSTS",
    ()=>LOCAL_POSTS,
    "POSTS",
    ()=>POSTS,
    "getPost",
    ()=>getPost
]);
// Original articles. Dates are the day each article was added to the site.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guides$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/guides.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guidePostsMeesho$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/guidePostsMeesho.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guidePostsFlipkart$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/guidePostsFlipkart.js [app-rsc] (ecmascript)");
;
;
;
const D = '2026-10-22';
const POSTS = [
    {
        slug: 'how-to-crop-meesho-shipping-label-pdf',
        category: 'Meesho',
        minutes: 4,
        date: D,
        title: 'How to Crop a Meesho Shipping Label PDF (Step by Step)',
        description: 'Crop a Meesho shipping label PDF in your browser: upload the file, check the detected crop, preview the result and download a print-ready PDF.',
        intro: 'A Meesho label PDF usually has the shipping label at the top of a larger page. Printing it as-is wastes paper, so most sellers crop each page down to the label first. This guide walks through doing that with the [Meesho label cropper](/meesho-label-cropper).',
        sections: [
            {
                h: 'Before you start',
                p: [
                    'Download the label PDF from your Meesho supplier panel and keep it unedited. Cropping works best on the original file, because the tool reads the text on each page to find where the label sits. Scanned or screenshot PDFs have no readable text, so automatic detection may miss them.'
                ]
            },
            {
                h: 'Steps',
                ol: [
                    'Open the [Meesho label cropper](/meesho-label-cropper) and make sure Meesho is selected.',
                    'Drag your PDF onto the upload area, or choose it with Browse Files. You can add more than one PDF from the same marketplace.',
                    'Leave auto-detect on. The tool looks for the label on every page and crops to it.',
                    'Turn on Group labels by SKU only if you want labels sorted for packing. This also produces a SKU picklist you can copy.',
                    'Press Crop Labels, then open the preview.',
                    'If the preview looks right, download the cropped PDF.'
                ]
            },
            {
                h: 'Check the crop before printing',
                p: [
                    'Scroll through the preview and look at a few things on several pages, not just the first: the barcode is complete, the address block is not clipped, and no part of a neighbouring page is showing. If detection missed a page, the tool tells you, and falls back to the manual crop area under Advanced crop settings.',
                    'The cropped pages keep the original vector text and barcodes and are not resized, so the output page is exactly the size of the area that was cropped.'
                ]
            },
            {
                h: 'Adjusting the crop manually',
                p: [
                    'Open Advanced crop settings to change the Left, Top, Width and Height values, given as a percentage of the page. These are used when auto-detect is off or fails. Change one value at a time, crop again and compare the preview.'
                ]
            },
            {
                h: 'Printing',
                p: [
                    'Once you have the file, see [printing on a 4×6 thermal printer](/blog/print-shipping-labels-on-4x6-thermal-printer) or [printing on A4 paper](/blog/how-to-print-shipping-labels-on-a4-paper). If something prints too small or cut off, use the [printing problems guide](/blog/how-to-fix-shipping-label-printing-problems).'
                ]
            }
        ],
        resources: [
            [
                'Meesho label cropper tool',
                'https://croplabelfree.online/meesho-label-cropper',
                'Crop Meesho label PDFs in your browser with automatic detection.'
            ],
            [
                'Print shipping labels on a 4x6 thermal printer',
                'https://croplabelfree.online/blog/print-shipping-labels-on-4x6-thermal-printer',
                'Paper size, scale and margin settings for thermal label printers.'
            ]
        ],
        related: [
            'how-to-crop-flipkart-shipping-label-pdf',
            'print-shipping-labels-on-4x6-thermal-printer',
            'shipping-label-pdf-privacy-and-security'
        ]
    },
    {
        slug: 'how-to-crop-flipkart-shipping-label-pdf',
        category: 'Flipkart',
        minutes: 4,
        date: D,
        title: 'How to Crop Flipkart Shipping Label PDFs Without Cutting Off Details',
        description: 'Crop Flipkart shipping label PDFs online: check label boundaries, adjust margins manually when needed, and verify the output before printing.',
        intro: 'Flipkart label PDFs place a smaller label in the middle of a larger page, so a plain print leaves a lot of blank paper. The [Flipkart label cropper](/flipkart-label-cropper) trims each page to the label. The important part is checking the result.',
        sections: [
            {
                h: 'Upload and crop',
                ol: [
                    'Open the [Flipkart label cropper](/flipkart-label-cropper) and select Flipkart.',
                    'Add your label PDF, or several PDFs from the same marketplace.',
                    'Keep auto-detect on and press Crop Labels.',
                    'Open the preview and review the pages.'
                ]
            },
            {
                h: 'How boundaries are found',
                p: [
                    'The tool reads the text on each page and uses it to locate the label box. That is why unedited seller-panel PDFs work best. Pages that are rotated or have an unusual origin are not auto-detected; those use the manual crop area instead, and the tool reports how many pages needed it.'
                ]
            },
            {
                h: 'What to verify in the output',
                ul: [
                    'The barcode and the tracking number are fully inside the page.',
                    'The delivery address and the order details are not clipped at any edge.',
                    'Pages that were not auto-detected look as good as the rest.',
                    'The number of cropped labels matches the number of orders you expected.'
                ]
            },
            {
                h: 'Removing unwanted margins',
                p: [
                    'If a crop leaves too much white space or touches the label edge, switch auto-detect off and tune the Left, Top, Width and Height percentages under Advanced crop settings. Keep a small safety margin: a label cropped right on its border can lose a line on some printers.'
                ]
            },
            {
                h: 'Sorting for packing',
                p: [
                    'Group labels by SKU sorts the cropped pages by SKU and gives you a picklist with quantities, which helps when many orders share a product.'
                ]
            },
            {
                h: 'Next step',
                p: [
                    'Print a single page first. The [thermal printing guide](/blog/print-shipping-labels-on-4x6-thermal-printer) and [troubleshooting guide](/blog/how-to-fix-shipping-label-printing-problems) cover the settings that matter. The general walkthrough is in [how to crop shipping labels](/how-to-crop-shipping-labels).'
                ]
            }
        ],
        resources: [
            [
                'Flipkart label cropper tool',
                'https://croplabelfree.online/flipkart-label-cropper',
                'Crop and sort Flipkart label PDFs by SKU in your browser.'
            ],
            [
                'Print shipping labels on a 4x6 thermal printer',
                'https://croplabelfree.online/blog/print-shipping-labels-on-4x6-thermal-printer',
                'Choose the right paper size and scale before printing.'
            ]
        ],
        related: [
            'how-to-crop-meesho-shipping-label-pdf',
            'how-to-fix-shipping-label-printing-problems',
            'how-to-print-shipping-labels-on-a4-paper'
        ]
    },
    {
        slug: 'print-shipping-labels-on-4x6-thermal-printer',
        category: 'Printing',
        minutes: 4,
        date: D,
        title: 'Printing Shipping Labels on a 4×6 Thermal Printer (100×150 mm)',
        description: 'Set up a 4x6 thermal printer for shipping labels: choose the right paper size, set scaling to 100%, remove margins and test the first label.',
        intro: 'A 4×6 inch label is about 100×150 mm, the standard size for thermal label rolls. Most print problems come from a mismatch between the page size of the PDF, the paper size in the printer driver and the scaling setting.',
        sections: [
            {
                h: 'Match the paper size',
                p: [
                    'In the print dialog or printer preferences, choose a paper size of 4×6 in (or 100×150 mm). If it is missing, create a custom size in the printer driver with those dimensions. Make sure the media type matches your roll, such as labels with gaps.'
                ]
            },
            {
                h: 'Know what you are printing',
                p: [
                    'The cropper outputs pages the same size as the cropped label, without scaling or margins. That size is whatever the original label area measured, so it may not be exactly 100×150 mm. If your printer is set to a fixed 4×6 page, the scaling setting decides whether the label fills it correctly.'
                ]
            },
            {
                h: 'Scaling and margins',
                ul: [
                    'Use 100% or Actual size when the label is already close to 4×6.',
                    'Use Fit to page only if you accept a small size change, and then test the barcode.',
                    'Set margins to None or Minimum. Default margins shrink or shift the label.',
                    'Turn off headers and footers in the browser print dialog.'
                ]
            },
            {
                h: 'Test the first label',
                ol: [
                    'Print only page 1 of the cropped PDF.',
                    'Check that all four edges of the content are present.',
                    'Measure the printed label against the roll if the size looks wrong.',
                    'Scan the barcode with the courier or marketplace app if you can.',
                    'Print the rest only after this test passes.'
                ]
            },
            {
                h: 'Keep the settings',
                p: [
                    'Once a setup works, save it as a printer preset so you do not repeat it every day. If a test fails, go to [fixing label printing problems](/blog/how-to-fix-shipping-label-printing-problems). To prepare the PDF, use the [Meesho](/meesho-label-cropper) or [Flipkart](/flipkart-label-cropper) cropper.'
                ]
            }
        ],
        resources: [
            [
                'How to print shipping labels on A4 paper',
                'https://croplabelfree.online/blog/how-to-print-shipping-labels-on-a4-paper',
                'Print labels on regular A4 sheets when you have no thermal printer.'
            ]
        ],
        related: [
            'how-to-fix-shipping-label-printing-problems',
            'how-to-print-shipping-labels-on-a4-paper',
            'how-to-crop-meesho-shipping-label-pdf'
        ]
    },
    {
        slug: 'how-to-print-shipping-labels-on-a4-paper',
        category: 'Printing',
        minutes: 3,
        date: D,
        title: 'How to Print Shipping Labels on A4 Paper',
        description: 'When an ordinary A4 printer is enough for shipping labels, which print settings to use, and what to know about printing several labels on one sheet.',
        intro: 'Not every seller has a thermal printer. An ordinary A4 inkjet or laser printer can print shipping labels, and it is a reasonable choice for low volumes if you cut and stick the labels yourself.',
        sections: [
            {
                h: 'When A4 makes sense',
                p: [
                    'A4 works for small daily volumes or while you are starting out. It costs more in time per label, because you must cut and attach each one. At higher volumes a thermal printer is usually more practical.'
                ]
            },
            {
                h: 'Print settings',
                ul: [
                    'Paper size: A4, matching the paper in the tray.',
                    'Scale: 100% or Actual size, not Fit, so the barcode keeps its proportions.',
                    'Margins: Default or Minimum. Check that nothing at the label edge is cut off.',
                    'Quality: Normal or High. Draft mode can make barcodes hard to scan.',
                    'Colour: black and white is fine for most labels.'
                ]
            },
            {
                h: 'Several labels on one sheet',
                p: [
                    'The cropper outputs one cropped label per page. It does not arrange several labels on a single A4 sheet. If you want that, use your PDF viewer or printer driver, which often has a Multiple pages per sheet option. Keep that scaling at 100% where the driver allows it, and scan-test the barcode afterwards.'
                ]
            },
            {
                h: 'Before you cut and stick',
                ol: [
                    'Print one page and scan the barcode.',
                    'Leave a small border so cutting does not clip the label.',
                    'Use clear tape or label sheets that do not cover the barcode with glare.',
                    'Do not fold the label across the barcode.'
                ]
            },
            {
                h: 'Related',
                p: [
                    'Crop first with the [Flipkart](/flipkart-label-cropper) or [Meesho](/meesho-label-cropper) cropper. If printing goes wrong, see [common label printing problems](/blog/how-to-fix-shipping-label-printing-problems).'
                ]
            }
        ],
        resources: [
            [
                'How to fix shipping label printing problems',
                'https://croplabelfree.online/blog/how-to-fix-shipping-label-printing-problems',
                'Fix clipped, tiny or blurry labels and barcodes that will not scan.'
            ]
        ],
        related: [
            'print-shipping-labels-on-4x6-thermal-printer',
            'how-to-fix-shipping-label-printing-problems',
            'how-to-crop-flipkart-shipping-label-pdf'
        ]
    },
    {
        slug: 'how-to-fix-shipping-label-printing-problems',
        category: 'Troubleshooting',
        minutes: 5,
        date: D,
        title: 'Shipping Label Not Scanning, Too Small or Cut Off? How to Fix It',
        description: 'Troubleshoot shipping label barcodes that will not scan, labels that print too small, and labels cut off at the edges, with practical checks in order.',
        intro: 'When a shipping label prints badly, the cause is usually one of a few settings. Work through the checks below in order and change one thing at a time.',
        sections: [
            {
                h: 'Label prints too small',
                ul: [
                    'Check that scaling is 100% or Actual size, not Fit or Shrink to printable area.',
                    'Check that the paper size in the print dialog matches the paper in the printer. A4 chosen for a 4×6 roll gives a tiny label.',
                    'Look at the PDF page size. A cropped label page is the size of the label itself.'
                ]
            },
            {
                h: 'Label is cut off',
                ul: [
                    'Set margins to None or Minimum.',
                    'Pick the paper size that matches the roll or sheet.',
                    'Re-check the crop in the preview. If the page was missed by auto-detect, adjust the manual crop area and crop again.',
                    'Leave a small safety margin on all sides.'
                ]
            },
            {
                h: 'Barcode will not scan',
                ol: [
                    'Confirm the label printed at its original size. Barcodes scaled up or down lose scanning reliability.',
                    'Increase print darkness or quality a step. Faint bars are a common cause.',
                    'Clean the thermal print head or the A4 printer nozzles, and run a test page.',
                    'Check that the roll is loaded the right way round and is not old or damaged.',
                    'Check the barcode is complete and not sliced by a crop, a fold or tape.',
                    'Scan with a different app or scanner to rule out the scanner.'
                ]
            },
            {
                h: 'Blurry or faded text',
                p: [
                    'Use a higher quality mode, replace worn ink or toner, and avoid very cheap label stock. On thermal printers, a dirty head and low darkness are the most frequent reasons.'
                ]
            },
            {
                h: 'If it still fails',
                p: [
                    'Re-download the original PDF and [crop it again](/how-to-crop-shipping-labels), then print a single page. Follow the [4×6 thermal setup](/blog/print-shipping-labels-on-4x6-thermal-printer) or [A4 settings](/blog/how-to-print-shipping-labels-on-a4-paper) from the start.'
                ]
            }
        ],
        resources: [
            [
                'Print shipping labels on a 4x6 thermal printer',
                'https://croplabelfree.online/blog/print-shipping-labels-on-4x6-thermal-printer',
                'Correct paper size and scale for 4x6 labels.'
            ],
            [
                'How to print shipping labels on A4 paper',
                'https://croplabelfree.online/blog/how-to-print-shipping-labels-on-a4-paper',
                'Scale and margin settings for A4 printing.'
            ]
        ],
        related: [
            'print-shipping-labels-on-4x6-thermal-printer',
            'how-to-print-shipping-labels-on-a4-paper',
            'how-to-crop-flipkart-shipping-label-pdf'
        ]
    },
    {
        slug: 'shipping-label-pdf-privacy-and-security',
        category: 'Privacy',
        minutes: 4,
        date: D,
        title: 'Shipping Label PDF Privacy: Protecting Customer Addresses and Phone Numbers',
        description: 'Shipping label PDFs contain customer names, addresses and phone numbers. Learn how to handle them safely and how browser-based cropping works.',
        intro: 'A day of shipping labels is effectively a customer list. Each label has a name, a delivery address and often a phone number. Handling these files carefully protects your customers and your business.',
        sections: [
            {
                h: 'What a label PDF contains',
                p: [
                    'Besides the address and phone number, labels show order and tracking details and SKUs. Treat the PDF like any other file with personal data, and keep it only as long as you need it.'
                ]
            },
            {
                h: 'How Label Cropper handles your file',
                p: [
                    'Label Cropper is a browser-based tool. The PDF is read and cropped by code running in your browser using the pdf.js and pdf-lib libraries, and the cropped PDF is created on your device. The application has no server component that receives your file. This describes how this site is built, not a guarantee about your device, browser extensions or network.'
                ]
            },
            {
                h: 'How to check any online tool',
                ol: [
                    'Read its privacy statement for how files are handled.',
                    'Open your browser developer tools, go to the Network tab, process a test file and look for upload requests carrying the PDF.',
                    'Test with a sample label with no real customer data first.',
                    'Prefer tools that state clearly whether files leave your device.'
                ]
            },
            {
                h: 'Good habits for sellers',
                ul: [
                    'Do not share label PDFs in public chats or social media posts.',
                    'Delete downloaded label files you no longer need, including from the Downloads folder.',
                    'Use a device with a screen lock and updated browser.',
                    'Print only the pages you need and dispose of paper copies carefully.',
                    'Limit who on your team can access order exports.'
                ]
            },
            {
                h: 'Related',
                p: [
                    'See the [homepage tool](/) or the guides for [Meesho](/blog/how-to-crop-meesho-shipping-label-pdf) and [Flipkart](/blog/how-to-crop-flipkart-shipping-label-pdf) labels.'
                ]
            }
        ],
        resources: [
            [
                'How to crop and check a shipping label PDF',
                'https://croplabelfree.online/how-to-crop-shipping-labels',
                'Step-by-step crop, preview and print checks, all done in your browser.'
            ]
        ],
        related: [
            'how-to-crop-meesho-shipping-label-pdf',
            'how-to-crop-flipkart-shipping-label-pdf',
            'how-to-fix-shipping-label-printing-problems'
        ]
    }
];
// Meesho and Flipkart English guides: attach platform, language, summary (meta-style line) and FAQ.
for (const p of POSTS){
    p.lang = 'en';
    p.path = `/blog/${p.slug}`;
    const pid = p.slug.includes('-meesho-') ? 'meesho' : p.slug.includes('-flipkart-') ? 'flipkart' : null;
    if (pid) {
        p.platform = pid;
        p.summary = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guides$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["enSummary"])(pid);
        p.faq = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guides$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["enFaq"])(pid);
    }
}
// Extra content for the two original how-to guides (questions 1 and 11): a worked example, common mistakes and FAQs.
const UPDATED = '2026-11-03';
const EXTRA = {
    'how-to-crop-meesho-shipping-label-pdf': {
        covers: [
            1
        ],
        cta: '/meesho-label-cropper#label-tool',
        rename: [
            'Steps',
            'How to crop Meesho shipping labels online'
        ],
        more: [
            {
                h: 'A practical example',
                p: [
                    'Example: a seller downloads a 20-page Meesho label PDF, selects Meesho, adds the file and presses Crop Labels. The tool produces Labels_Meesho_20.pdf with 20 label-only pages. In the preview they check pages 1, 10 and 20 for a complete barcode and address, then download and print one test label.'
                ]
            },
            {
                h: 'Common mistakes and fixes',
                ul: [
                    'Choosing Flipkart for a Meesho PDF: select Meesho and crop again.',
                    'Using a screenshot or scanned copy: download the original label PDF again, because detection reads the text in the PDF.',
                    'Expecting a 4x6 page: the output keeps the label\'s own size. See [Meesho PDF to 4x6](/blog/meesho-pdf-to-4x6-label).',
                    'Not checking the preview: if some pages are reported as undetected, check them and adjust the crop area.'
                ]
            }
        ],
        faq: [
            {
                q: 'Does the crop remove the invoice from the Meesho PDF?',
                a: 'The cropped pages show the label only, so the invoice below it is not visible. The crop hides it rather than erasing it, so do not use it to redact the invoice. Your original file is not changed. See [how the invoice is handled](/blog/meesho-pdf-to-4x6-label#invoice).'
            }
        ],
        related: [
            'meesho-label-cropper-guide',
            'meesho-pdf-to-4x6-label',
            'meesho-bulk-label-cropping'
        ]
    },
    'how-to-crop-flipkart-shipping-label-pdf': {
        covers: [
            11
        ],
        cta: '/flipkart-label-cropper#label-tool',
        rename: [
            'Upload and crop',
            'How to crop Flipkart shipping labels online'
        ],
        more: [
            {
                h: 'A practical example',
                p: [
                    'Example: a seller adds a 15-page Flipkart PDF, keeps auto-detect on and presses Crop Labels. The result is Labels_Flipkart_15.pdf. In the preview they confirm that the barcode and tracking number are complete on several pages, then print one test label.'
                ]
            },
            {
                h: 'Common mistakes and fixes',
                ul: [
                    'Choosing Meesho for a Flipkart PDF: select Flipkart and crop again.',
                    'Cropping a screenshot: use the original label PDF.',
                    'Expecting exact 4x6 output: see [Flipkart PDF to 4x6](/blog/flipkart-pdf-to-4x6-label).',
                    'Cropping too tightly by hand: keep a small margin around the label.'
                ]
            }
        ],
        faq: [
            {
                q: 'Does the Flipkart crop include the invoice?',
                a: 'No. The cropped pages show the label area only. The crop hides the rest rather than erasing it, so it is not a redaction. Your original file is not changed. See [how the invoice is handled](/blog/flipkart-pdf-to-4x6-label#invoice).'
            }
        ],
        related: [
            'flipkart-label-cropper-guide',
            'flipkart-pdf-to-4x6-label',
            'flipkart-bulk-label-cropping'
        ]
    }
};
for (const p of POSTS){
    const x = EXTRA[p.slug];
    if (!x) continue;
    p.covers = x.covers;
    p.cta = x.cta;
    p.updated = UPDATED;
    p.sections = p.sections.map((s)=>s.h === x.rename[0] ? {
            ...s,
            h: x.rename[1]
        } : s);
    p.sections.splice(p.sections.length - 1, 0, ...x.more);
    p.faq = [
        ...p.faq,
        ...x.faq
    ];
    p.related = [
        ...new Set([
            ...p.related,
            ...x.related
        ])
    ];
}
// New SEO guides (questions 2-10, 12-20). They carry their own language and do not join the hreflang cluster of the
// platform guides above, so no `platform` is set; `cta` points the call-to-action at the right tool page.
const GUIDE_POSTS = [
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guidePostsMeesho$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MEESHO_GUIDE_POSTS"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guidePostsFlipkart$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["FLIPKART_GUIDE_POSTS"]
];
for (const p of GUIDE_POSTS)p.path = `/blog/${p.slug}`;
const GENERATED = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guides$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildGeneratedPosts"])();
const ENGLISH_POSTS = [
    ...POSTS,
    ...GUIDE_POSTS,
    ...GENERATED.filter((p)=>p.lang === 'en')
];
const LOCAL_POSTS = GENERATED.filter((p)=>p.lang !== 'en');
const ALL_POSTS = [
    ...ENGLISH_POSTS,
    ...LOCAL_POSTS
];
const BLOG_INDEX = {
    title: 'Shipping Label Guides for Flipkart & Meesho Sellers | Label Cropper Blog',
    description: 'Practical guides on cropping, printing and protecting Flipkart and Meesho shipping label PDFs, including thermal 4x6 printing and troubleshooting.'
};
const getPost = (slug)=>ENGLISH_POSTS.find((p)=>p.slug === slug);
}),
"[project]/src/faqData.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HOME_FAQ",
    ()=>HOME_FAQ,
    "marketFaq",
    ()=>marketFaq
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/platforms.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/seoQuestions.js [app-rsc] (ecmascript)");
;
;
const HOME_FAQ = [
    {
        q: 'What is a shipping label cropper?',
        a: 'A shipping label cropper trims a marketplace PDF down to just the shipping label. Seller panels usually give you a full A4 page with the label plus an invoice or other details; the cropper keeps only the label so it can be printed on a label printer.'
    },
    {
        q: 'Which marketplaces does it work with?',
        a: 'Meesho and Flipkart labels are detected automatically. You can also adjust the crop area yourself in Advanced crop settings and check it in the preview.'
    },
    {
        q: 'How do I crop a Flipkart shipping label?',
        a: 'Select Flipkart, drop your label PDF(s) into the tool and click Crop labels. The label position is detected automatically on every page. Then preview the result, download the cropped PDF, or copy the SKU picklist.'
    },
    {
        q: 'How do I crop a Meesho shipping label?',
        a: 'Select Meesho, drop your label PDF(s) into the tool and click Crop labels. The label is detected automatically and the invoice section below it is left out. Then preview, download the PDF, or copy the SKU picklist.'
    },
    {
        q: 'Can I crop multiple shipping label PDFs?',
        a: 'Yes. You can choose several PDF files at once. All their labels are cropped and combined into a single PDF, and you can optionally group them by SKU. Choose one marketplace per run.'
    },
    {
        q: 'Can I prepare labels for a 4x6 thermal printer?',
        a: 'Yes, that is what the tool is for. Each page of the output is just the label, with no margins or extra text, and the original text and barcodes are kept sharp. The pages keep the label’s original size, so in your print dialog choose your 4x6 (100x150mm) paper size and check the scaling.'
    },
    {
        q: 'Are my PDF files uploaded to a server?',
        a: 'No. Your PDFs are processed locally in your browser. They are not uploaded to a server.'
    },
    {
        q: 'Is this shipping label cropper free?',
        a: 'Yes. It is free to use, with no sign-up.'
    },
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(19, `There is no single tool that is best for everyone, and we cannot verify claims about other tools, so here is what to check instead. For 4x6 thermal printing you want reliable label detection for your marketplace, output that keeps barcodes sharp instead of turning the page into a picture, a preview before you print, and clear information about the output size.

Label Cropper is built for Meesho and Flipkart labels only. It keeps the original text and barcodes, shows a preview and can group labels by SKU. It does not resize labels to an exact 4x6 page or place several labels on one sheet, so you set the 4x6 paper size and scaling in your print dialog. The full checklist is in the [4x6 thermal label cropper guide](/blog/4x6-thermal-label-cropper-guide).`),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(20, `Use a cropper that crops the original PDF instead of re-drawing the page as an image. Label Cropper copies the chosen area of each original page into the new PDF without resizing it, so the text and barcodes stay as they were in your file. It cannot improve a barcode that was low quality in the original.

After cropping, most quality loss happens at print time: scaling the page up or down, a draft print mode, low darkness or a dirty print head. Print at 100% or Actual size where you can, and scan-test one label before printing a batch. No tool can promise that every barcode will scan on every printer, so always test. More in [shipping label barcode quality](/blog/shipping-label-barcode-quality).`)
];
const MARKET_QA = {
    meesho: [
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(1, `Select Meesho in the tool, add your unedited Meesho label PDF (one or several files), leave "Auto-detect label position on every page" ticked and press Crop Labels. Check the preview, then download the cropped PDF. The file is processed in your browser and is not uploaded.

Step-by-step with a checklist: [how to crop a Meesho shipping label PDF](/blog/how-to-crop-meesho-shipping-label-pdf).`),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(2, `Tool mein Meesho select karo, seller panel se download ki hui original label PDF upload karo aur Crop Labels dabao. Preview mein barcode aur address check karo, phir cropped PDF download kar lo. File aapke browser mein hi process hoti hai, kisi server par upload nahi hoti.

Poori Hinglish guide: [Meesho ka label cropper kaise kare](/blog/hinglish/meesho-label-cropper-kaise-kare).`),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(3, `Ye site hi ek free Meesho label cropper hai. Is page ke upar wale tool mein PDF daalo aur crop karo: sign-up aur watermark ki zaroorat nahi. Tool kya karta hai aur kya nahi (jaise exact 4x6 resize nahi karta), ye English mein [Meesho label cropper guide](/blog/meesho-label-cropper-guide) mein likha hai.`),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(4, `Label Cropper crops the Meesho label out of the page but does not resize it to an exact 4x6. Each output page keeps the cropped label's own size. To print on a 4x6 (100x150 mm) roll, choose that paper size in the print dialog and set the scaling. In the layout this tool handles, the Meesho label is wider than it is tall, so test the scaling and scan the barcode on one label first. Details: [Meesho PDF to 4x6 label](/blog/meesho-pdf-to-4x6-label).`),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(5, `The tool does not delete the invoice from your file. It crops each page down to the label area, so the invoice that sits below the label is not visible in the cropped PDF. The crop hides the rest of the page rather than erasing it: the new file still carries the original page content, clipped to the label, so do not rely on it to redact the invoice before sharing the file. Your original PDF is unchanged and the invoice is not saved separately. Check a few pages in the preview. More in [removing the invoice from a Meesho label PDF](/blog/meesho-pdf-to-4x6-label#invoice).`),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(6, `Cropped PDF download karo, use PDF viewer mein kholo, print dialog mein paper size 4x6 (100x150 mm) chuno, margins None ya Minimum rakho aur scaling check karo. Pehle sirf ek label print karke barcode scan karke dekho, phir baaki print karo. Printer ke model ke hisaab se settings alag ho sakti hain, isliye hum kisi specific printer ki compatibility ka daava nahi karte. Poori guide: [Meesho thermal printer guide](/blog/meesho-thermal-printer-guide).`),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(7, `Yes. Add several Meesho PDFs at once, or add more files one after another, then press Crop Labels. Every page of every file is cropped and the labels are merged into a single PDF, which you can optionally group by SKU. Use one marketplace per run: Meesho and Flipkart PDFs have to be cropped separately. See [bulk Meesho label cropping](/blog/meesho-bulk-label-cropping).`),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(8, `Cropping se barcode blur nahi hota: tool original text aur barcode ko dobara draw ya resize nahi karta. Blur aksar print ke samay hota hai: page ko zyada chhota ya bada scale karna, low print quality ya darkness, dirty print head, ya sirf screen par kam zoom hona. Agar original PDF ka barcode hi low-quality image hai, to crop use behtar nahi bana sakta. Check karne ke steps: [shipping label barcode quality](/blog/shipping-label-barcode-quality).`),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(9, `Label Cropper does not download labels from Meesho. You download the label PDF yourself from your Meesho supplier account, and because the menus and options can change, follow Meesho's own current instructions for that step. What matters for cropping is that the file is the original PDF: unlocked, unedited and not a screenshot. Then add it to the tool. More in [bulk Meesho label cropping](/blog/meesho-bulk-label-cropping#download).`),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(10, `Cropped PDF download karo (ya Preview Result se browser ke PDF viewer mein kholo) aur Print dabao. Sahi paper size chuno, margins None ya Minimum rakho aur scaling dhyan se set karo. Pehle sirf page 1 print karke barcode scan karke dekho, phir poora batch print karo. Steps aur common galtiyan: [Meesho thermal printer guide](/blog/meesho-thermal-printer-guide).`)
    ],
    flipkart: [
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(11, `Select Flipkart in the tool, add your unedited Flipkart label PDF (one or several files), leave "Auto-detect label position on every page" ticked and press Crop Labels. Review the preview, then download the cropped PDF. Your file is processed in the browser and is not uploaded.

Step-by-step with a checklist: [how to crop Flipkart shipping label PDFs](/blog/how-to-crop-flipkart-shipping-label-pdf).`),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(12, `Tool mein Flipkart select karo, seller panel se download ki hui label PDF upload karo aur Crop Labels dabao. Preview mein barcode aur address poora dikhe to cropped PDF download karo. Aur detail mein: [Flipkart label cropper guide](/blog/flipkart-label-cropper-guide) aur Hinglish mein [Flipkart ka label cropper kaise kare](/blog/hinglish/flipkart-label-cropper-kaise-kare).`),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(13, `Yes. This tool is free, needs no sign-up and adds no watermark. Add one or more Flipkart label PDFs, tick "Group labels by SKU" and press Crop Labels: the cropped labels are sorted by the SKU text the tool can read, and a SKU picklist with quantities is shown that you can copy. Sorting is by SKU only, not by courier, order date or pincode, and a label without readable SKU text is listed as UNKNOWN. See the [Flipkart label cropper guide](/blog/flipkart-label-cropper-guide).`),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(14, `Label Cropper crops the Flipkart label out of the page but does not resize it to an exact 4x6. Each output page keeps the cropped label's size, which in the layout this tool handles is a portrait label of roughly 3 x 5 inches. For a 4x6 (100x150 mm) roll, choose that paper size when printing and check the scaling, then test one label. Details: [Flipkart PDF to 4x6 label](/blog/flipkart-pdf-to-4x6-label).`),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(15, `The tool does not delete the invoice from your file. It finds the Flipkart label on each page and crops to it, so the invoice below the label is not visible in the cropped PDF. The crop hides the rest of the page rather than erasing it, so do not rely on it to redact the invoice before sharing the file. The original PDF is unchanged and the invoice is not saved separately. Check the preview, and see [removing the invoice from a Flipkart label](/blog/flipkart-pdf-to-4x6-label#invoice).`),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(16, `Crop the PDF, download it and open it in a PDF viewer. In the print dialog choose your thermal printer, set the paper size to 4x6 (100x150 mm), set margins to None or Minimum and check the scaling. Print one label first and scan its barcode before printing the rest. Settings differ between printer models, so we do not claim support for any specific model. Full steps: [Flipkart thermal printer guide](/blog/flipkart-thermal-printer-guide).`),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(17, `Add all your Flipkart PDFs at once (or add more files one after another) and press Crop Labels. All pages are cropped and merged into one PDF. Tick "Group labels by SKU" if you want same-SKU labels together. Flipkart and Meesho files must be cropped in separate runs. More in [bulk Flipkart label cropping](/blog/flipkart-bulk-label-cropping).`),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$seoQuestions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["qa"])(18, `Pehle check karo ki barcode poora print hua hai aur crop se kata nahi. Phir print scaling 100% ya Actual size ke paas rakho, print darkness/quality badhao, print head saaf karo aur alag scanner ya app se scan karke dekho. Crop karne se barcode ki quality kam nahi hoti, par original PDF ya print settings kharab ho to scan fail ho sakta hai. Poore steps: [shipping label barcode quality](/blog/shipping-label-barcode-quality).`)
    ]
};
function marketFaq(pid) {
    const { name, auto } = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PLATFORMS"][pid];
    return [
        ...MARKET_QA[pid],
        {
            q: `Is the ${name} label cropper free?`,
            a: 'Yes. It is free to use, with no sign-up and no watermark.'
        },
        auto ? {
            q: `Does it detect the ${name} label automatically?`,
            a: `Yes. The ${name} layout is detected from the PDF text on each page. If a page is not detected, the tool reports it and uses the manual crop area for that page, so check the preview.`
        } : {
            q: `Does it detect the ${name} label automatically?`,
            a: `Not yet. Automatic detection is built for the Flipkart and Meesho layouts. For ${name}, set Left, Top, Width and Height in Advanced crop settings, crop, and check the preview. The same area is used on every page.`
        },
        {
            q: `Can I crop and sort ${name} labels by SKU?`,
            a: 'You can add several PDFs from one marketplace, tick Group labels by SKU and copy the SKU picklist. This needs readable SKU text in the PDF; otherwise the picklist shows UNKNOWN for that label.'
        },
        {
            q: 'Are my label PDFs uploaded?',
            a: 'No. The PDF is read and cropped in your browser and is not sent to a Label Cropper server.'
        }
    ];
}
}),
"[project]/src/footerData.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "COMPANY_LINKS",
    ()=>COMPANY_LINKS,
    "CONTACT",
    ()=>CONTACT,
    "LEGAL_LINKS",
    ()=>LEGAL_LINKS,
    "SOCIAL_LINKS",
    ()=>SOCIAL_LINKS,
    "TOOL_LINKS",
    ()=>TOOL_LINKS
]);
// Footer content. Keep internal links aligned with routes registered in seoPages.js.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/platforms.js [app-rsc] (ecmascript)");
;
const TOOL_LINKS = [
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PLATFORM_ORDER"].map((p)=>({
            label: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PLATFORMS"][p].name} Label Cropper`,
            href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PLATFORMS"][p].path
        })),
    {
        label: 'Crop PDF Online',
        href: '/#label-tool'
    }
];
const COMPANY_LINKS = [
    {
        label: 'Privacy Policy',
        href: '/privacy'
    },
    {
        label: 'Terms & Conditions',
        href: '/terms'
    },
    {
        label: 'Seller Blog & Guides',
        href: '/blog'
    }
];
const LEGAL_LINKS = [
    {
        label: 'Privacy',
        href: '/privacy'
    },
    {
        label: 'Terms',
        href: '/terms'
    }
];
const CONTACT = {
    email: 'deepakbusiness004@gmail.com'
};
const SOCIAL_LINKS = [];
}),
"[project]/src/guideLinks.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Hand-written guides per marketplace, for internal linking from the home page and the marketplace pages.
__turbopack_context__.s([
    "GUIDE_LINKS",
    ()=>GUIDE_LINKS
]);
const GUIDE_LINKS = {
    meesho: [
        [
            'How to crop a Meesho shipping label PDF',
            '/blog/how-to-crop-meesho-shipping-label-pdf'
        ],
        [
            'Meesho label cropper guide: features and limits',
            '/blog/meesho-label-cropper-guide'
        ],
        [
            'Meesho PDF to 4x6 label, and what happens to the invoice',
            '/blog/meesho-pdf-to-4x6-label'
        ],
        [
            'Meesho label thermal printer par kaise print kare',
            '/blog/meesho-thermal-printer-guide'
        ],
        [
            'Crop multiple Meesho labels at once',
            '/blog/meesho-bulk-label-cropping'
        ]
    ],
    flipkart: [
        [
            'How to crop Flipkart shipping label PDFs',
            '/blog/how-to-crop-flipkart-shipping-label-pdf'
        ],
        [
            'Flipkart label cropper guide: crop and sort by SKU',
            '/blog/flipkart-label-cropper-guide'
        ],
        [
            'Flipkart shipping label PDF to 4x6, and the invoice',
            '/blog/flipkart-pdf-to-4x6-label'
        ],
        [
            'Print Flipkart labels on a thermal printer',
            '/blog/flipkart-thermal-printer-guide'
        ],
        [
            'Crop multiple Flipkart labels together',
            '/blog/flipkart-bulk-label-cropping'
        ]
    ],
    general: [
        [
            'Shipping label barcode quality: blur, scanning and cropping',
            '/blog/shipping-label-barcode-quality'
        ],
        [
            '4x6 thermal label cropper: what to look for',
            '/blog/4x6-thermal-label-cropper-guide'
        ]
    ]
};
}),
"[project]/src/guidePostsFlipkart.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FLIPKART_GUIDE_POSTS",
    ()=>FLIPKART_GUIDE_POSTS
]);
// New Flipkart and general guides. Every claim here is limited to what the app does (see cropper.js / labelLogic.js).
const D = '2026-11-03';
const FLIPKART_GUIDE_POSTS = [
    {
        slug: 'flipkart-label-cropper-guide',
        category: 'Flipkart',
        minutes: 5,
        date: D,
        lang: 'en',
        cta: '/flipkart-label-cropper#label-tool',
        covers: [
            12,
            13
        ],
        title: 'Free Flipkart Label Crop and Sort Tool Online: How It Works',
        seoTitle: 'Free Flipkart Label Crop and Sort Tool Online | Label Cropper',
        description: 'How the free Flipkart label cropper crops label PDFs and sorts them by SKU, what the picklist contains, and what the tool cannot sort or resize.',
        intro: 'A free online tool to crop and sort Flipkart labels is the [Flipkart label cropper](/flipkart-label-cropper) on this site. It crops each Flipkart label page in your browser, can group the labels by SKU and shows a SKU picklist you can copy. There is no sign-up and no watermark. This guide explains exactly what "sort" means here.',
        sections: [
            {
                h: 'What the tool crops',
                p: [
                    'It finds the Flipkart label on each page by looking for the "Not for resale" text and crops to the label box. The invoice below the label is not visible in the cropped pages. The original text and barcodes are carried into the new PDF without resizing.'
                ],
                fig: {
                    kind: 'flipkart',
                    alt: 'Illustration of a page with the shipping label in the upper middle and the invoice area below it. An arrow points to a cropped page that contains only the label.',
                    caption: 'Illustration only: the label is kept, the invoice area is not visible in the cropped page.'
                }
            },
            {
                h: 'How sorting by SKU works',
                ol: [
                    'Select Flipkart and add one or more Flipkart label PDFs.',
                    'Tick "Group labels by SKU".',
                    'Press Crop Labels. The cropped pages are ordered by SKU text, so labels of the same SKU are together.',
                    'Use the SKU picklist shown after cropping and press Copy picklist to paste the SKU and quantity list elsewhere.'
                ]
            },
            {
                h: 'What it cannot sort',
                ul: [
                    'It sorts by SKU only, not by courier, order date, pincode or product size.',
                    'It needs readable SKU text in the PDF. If it cannot find one, the label is listed as UNKNOWN but is still cropped.',
                    'It cannot mix marketplaces in one run.',
                    'It does not resize labels to 4x6. See [Flipkart PDF to 4x6](/blog/flipkart-pdf-to-4x6-label).'
                ]
            },
            {
                h: 'Flipkart ka label cropper kaise kare? (Hinglish)',
                lang: 'hi-Latn',
                p: [
                    'Tool mein Flipkart select karo, seller panel se download ki hui label PDF upload karo aur Crop Labels dabao. Agar SKU ke hisaab se order chahiye to "Group labels by SKU" tick karo. Preview mein barcode aur address check karke cropped PDF download karo. Poori Hinglish guide: [Flipkart ka Label Cropper Kaise Kare](/blog/hinglish/flipkart-label-cropper-kaise-kare).'
                ]
            },
            {
                h: 'A practical example',
                p: [
                    'Example: a seller adds two Flipkart PDFs and ticks Group labels by SKU. The picklist reads "MUG-WHITE 14", "MUG-BLACK 9" and "UNKNOWN 1". The UNKNOWN label is a page where the SKU text could not be read, so they check that one by hand in the preview before packing.'
                ]
            },
            {
                h: 'Common mistakes and fixes',
                ul: [
                    'Expecting a courier-wise sort: sort and pack by courier yourself after cropping.',
                    'Ignoring UNKNOWN entries: open the preview and identify those orders manually.',
                    'Using an edited or screenshot PDF: download the original label PDF again.'
                ]
            }
        ],
        faq: [
            {
                q: 'Does sorting change which labels are in the PDF?',
                a: 'No. Sorting only changes the order of the pages. The number of labels is the same.'
            },
            {
                q: 'Can I copy the picklist?',
                a: 'Yes. Press Copy picklist after cropping. It copies each SKU and its quantity.'
            },
            {
                q: 'Is the Flipkart label cropper really free?',
                a: 'Yes. It is free to use, with no sign-up and no watermark.'
            }
        ],
        related: [
            'how-to-crop-flipkart-shipping-label-pdf',
            'flipkart-bulk-label-cropping',
            'flipkart-pdf-to-4x6-label'
        ]
    },
    {
        slug: 'flipkart-pdf-to-4x6-label',
        category: 'Flipkart',
        minutes: 6,
        date: D,
        lang: 'en',
        cta: '/flipkart-label-cropper#label-tool',
        covers: [
            14,
            15
        ],
        title: 'How to Convert a Flipkart Shipping Label PDF Into 4x6',
        seoTitle: 'Flipkart Shipping Label PDF to 4x6: Steps and Limits | Label Cropper',
        description: 'Crop a Flipkart label PDF and print it on 4x6 (100x150 mm) stock. Learn the cropped label size, why the invoice does not show and which print checks to run.',
        intro: 'LabelCrop does not convert a Flipkart label PDF into an exact 4x6 page. It crops the label out of the page and keeps the label\'s own size, which in the layout the tool handles is a portrait label of roughly 3 by 5 inches. You then choose 4x6 (100x150 mm) paper and scaling when printing. Start with the [Flipkart label cropper](/flipkart-label-cropper).',
        sections: [
            {
                h: 'Steps: crop, then fit to 4x6',
                ol: [
                    'Crop the PDF with the [Flipkart label cropper](/flipkart-label-cropper) and download it.',
                    'Open the cropped PDF and note its page size in the document properties.',
                    'In the print dialog set paper size to 4x6 in (100x150 mm). If it is missing, add a custom size in the printer driver.',
                    'Set margins to None or Minimum.',
                    'Pick the scaling. A label of about 3 x 5 inches is smaller than 4x6, so Actual size leaves white space and Fit to page enlarges it slightly. Either is fine if the barcode scans.',
                    'Print one label first, check all edges and scan it, then print the rest.'
                ]
            },
            {
                h: 'Why the size is not exactly 4x6',
                p: [
                    'The crop follows the label box on the Flipkart page, with a small safety margin. It is not stretched to a fixed paper size, because stretching can distort the barcode. The sizes above come from the layout the detector was measured on and can change if Flipkart changes its PDF, so rely on your own file\'s page size.'
                ]
            },
            {
                h: 'How to remove the invoice from a Flipkart shipping label',
                id: 'invoice',
                p: [
                    'There is no delete-invoice button. The crop shows only the label area, so the invoice beneath it does not appear in the output.'
                ],
                ul: [
                    'The crop hides the rest of the page, it does not erase it. The new file still contains the original page content, clipped to the label. Do not use it to redact an invoice before sharing the file.',
                    'The original PDF is unchanged, and the invoice is not saved separately.',
                    'Every page is cropped. If your file contains non-label pages, remove them first with a PDF tool you trust.',
                    'If the result says some pages were not detected, those pages used the fallback area. Check them in the preview.'
                ]
            },
            {
                h: 'A practical example',
                p: [
                    'Example: a seller crops a 40-page Flipkart PDF and downloads Labels_Flipkart_40.pdf. They print at 4x6, margins None, Fit to page. The label fills the roll and the barcode scans on page 1, so they print the rest.'
                ]
            },
            {
                h: 'Common mistakes and fixes',
                ul: [
                    'Choosing A4 paper for a 4x6 roll: the label prints tiny. Match paper size to the roll.',
                    'Leaving default margins: set None or Minimum.',
                    'Skipping the test label: always scan one first.'
                ]
            }
        ],
        faq: [
            {
                q: 'Does the Flipkart label crop include the invoice?',
                a: 'No. The output shows the label area only. Your original file still has the invoice, and the cropped file still holds the clipped page data, so it is not a redaction.'
            },
            {
                q: 'Can the tool enlarge the label to fill 4x6?',
                a: 'No. Scaling is done in your print dialog. Test the barcode after scaling.'
            },
            {
                q: 'What if the label is clipped?',
                a: 'Check the undetected count after cropping. Adjust Left, Top, Width and Height under Advanced crop settings, crop again and re-check the preview.'
            }
        ],
        related: [
            'flipkart-thermal-printer-guide',
            'how-to-crop-flipkart-shipping-label-pdf',
            '4x6-thermal-label-cropper-guide'
        ]
    },
    {
        slug: 'flipkart-thermal-printer-guide',
        category: 'Flipkart',
        minutes: 5,
        date: D,
        lang: 'en',
        cta: '/flipkart-label-cropper#label-tool',
        covers: [
            16
        ],
        title: 'How to Print Flipkart Labels on a Thermal Printer',
        seoTitle: 'Print Flipkart Labels on a Thermal Printer (4x6) | Label Cropper',
        description: 'Print cropped Flipkart labels on a 4x6 thermal printer: paper size, margins, scaling and the one-label test to run before printing a whole batch.',
        intro: 'To print Flipkart labels on a thermal printer, crop the label PDF first, then print the cropped PDF with the paper size set to 4x6 (100x150 mm), margins at None or Minimum and the scaling checked. Always print and scan one label before the rest. Crop your file in the [Flipkart label cropper](/flipkart-label-cropper).',
        sections: [
            {
                h: 'Steps',
                ol: [
                    'Crop and download the PDF from the [Flipkart label cropper](/flipkart-label-cropper).',
                    'Open it in a PDF viewer and press Print.',
                    'Select your thermal printer and set paper size to 4x6 in (100x150 mm), or create that custom size in the driver.',
                    'Check that the media type matches your roll, for example labels with gaps.',
                    'Set margins to None or Minimum and turn off headers and footers.',
                    'Choose scaling (see below), print page 1 only and scan the barcode.',
                    'If it passes, print the remaining pages.'
                ]
            },
            {
                h: 'Choosing the scaling',
                ul: [
                    'Actual size keeps the original proportions, which suits barcodes. The label (about 3 x 5 inches in the supported layout) will sit on the 4x6 page with some space around it.',
                    'Fit to page enlarges the label to fill more of the page. Use it if you want a larger print, then re-test the scan.',
                    'Avoid anything that squeezes the label into a different shape.'
                ]
            },
            {
                h: 'About printer compatibility',
                p: [
                    'We cannot test every thermal printer, so we do not claim that any specific model works. The steps above are generic. Driver names and options vary, so run the one-label test on your own printer, and save a printer preset once it works.'
                ]
            },
            {
                h: 'A practical example',
                p: [
                    'Example: a seller crops 60 labels and opens Labels_Flipkart_60.pdf. With paper 4x6, margins None and Actual size they print page 1. The barcode scans on the first try, so they print pages 2 to 60 in one go.'
                ]
            },
            {
                h: 'Common mistakes and fixes',
                ul: [
                    'Prints are faint: raise print darkness and clean the print head.',
                    'Label is cut off: set margins to None and check the paper size.',
                    'Label is tiny: the paper size is probably A4. Choose 4x6.',
                    'Label prints on two labels: the paper size or media setting does not match the roll.'
                ]
            }
        ],
        faq: [
            {
                q: 'Can I print the cropped Flipkart PDF on an A4 printer?',
                a: 'Yes, any printer can print a PDF. Keep scaling close to 100% and scan-test one label. See [printing on A4 paper](/blog/how-to-print-shipping-labels-on-a4-paper).'
            },
            {
                q: 'My barcode will not scan after printing. What now?',
                a: 'Check scaling, print darkness, the print head and the scanner. The steps are in [shipping label barcode quality](/blog/shipping-label-barcode-quality).'
            },
            {
                q: 'Does LabelCrop connect to my printer?',
                a: 'No. It creates the PDF. You print it from your PDF viewer or browser using your normal print dialog.'
            }
        ],
        related: [
            'flipkart-pdf-to-4x6-label',
            'shipping-label-barcode-quality',
            'print-shipping-labels-on-4x6-thermal-printer'
        ]
    },
    {
        slug: 'flipkart-bulk-label-cropping',
        category: 'Flipkart',
        minutes: 4,
        date: D,
        lang: 'en',
        cta: '/flipkart-label-cropper#label-tool',
        covers: [
            17
        ],
        title: 'How to Crop Multiple Flipkart Shipping Labels Together',
        seoTitle: 'Crop Multiple Flipkart Shipping Labels Together | Label Cropper',
        description: 'Crop many Flipkart labels in one run: add several PDFs, merge them into a single cropped PDF and optionally group the labels by SKU.',
        intro: 'To crop multiple Flipkart shipping labels together, add all your Flipkart label PDFs in one run. Every page of every file is cropped and the labels are merged into one PDF. Open the [Flipkart label cropper](/flipkart-label-cropper) to try it.',
        sections: [
            {
                h: 'Steps',
                ol: [
                    'Open the [Flipkart label cropper](/flipkart-label-cropper) and select Flipkart.',
                    'Choose several PDFs in the file picker or drag them in. You can add more files in further rounds, and remove one with the bin icon.',
                    'Keep auto-detect on. Tick "Group labels by SKU" if you want same-SKU labels together.',
                    'Press Crop Labels, check the preview and download the merged PDF, named like Labels_Flipkart_50.pdf.',
                    'Copy the SKU picklist if you need a packing list.'
                ]
            },
            {
                h: 'Rules for a mixed batch',
                ul: [
                    'One marketplace per run. Flipkart and Meesho files must be cropped separately.',
                    'Original label PDFs work best. Scanned copies have no text to detect.',
                    'Every page is cropped, so remove non-label pages from the files first.'
                ]
            },
            {
                h: 'Check before printing',
                p: [
                    'Look at pages from the start, middle and end of the preview and compare the page count with your orders. If some pages were reported as undetected, they used the fallback area, so check them closely.'
                ]
            },
            {
                h: 'A practical example',
                p: [
                    'Example: a seller exports labels in two batches, 25 and 35 pages. They add both PDFs, tick Group labels by SKU and press Crop Labels. The output has 60 pages, and the picklist shows how many of each SKU to pack.'
                ]
            },
            {
                h: 'Common mistakes and fixes',
                ul: [
                    'Mixing marketplaces: run each marketplace separately.',
                    'Very large batches that slow the browser: crop in smaller batches.',
                    'Not checking the count: compare pages with orders.'
                ]
            }
        ],
        faq: [
            {
                q: 'Is there a fixed limit on the number of Flipkart labels?',
                a: 'The tool sets no label limit of its own, but processing happens in your browser, so very large batches depend on your device\'s memory.'
            },
            {
                q: 'Do the labels keep their original order?',
                a: 'Yes, unless you tick Group labels by SKU, which sorts them by SKU text.'
            }
        ],
        related: [
            'flipkart-label-cropper-guide',
            'how-to-crop-flipkart-shipping-label-pdf',
            'meesho-bulk-label-cropping'
        ]
    },
    {
        slug: 'shipping-label-barcode-quality',
        category: 'Printing',
        minutes: 6,
        date: D,
        lang: 'en',
        covers: [
            8,
            18,
            20
        ],
        title: 'How to Crop a Shipping Label PDF Without Losing Barcode Quality',
        seoTitle: 'Crop Shipping Label PDF Without Losing Barcode Quality | Label Cropper',
        description: 'How to keep barcodes sharp when cropping and printing shipping labels, and what to check when a Meesho label looks blurry or a Flipkart barcode will not scan.',
        intro: 'To crop a shipping label PDF without losing barcode quality, use a cropper that cuts the original page instead of turning it into a picture. Label Cropper copies the chosen area of the original page without resizing it, so the barcode is as sharp as it was in your file. Most quality loss then happens when printing. The checks below cover both.',
        sections: [
            {
                h: 'What Label Cropper does to the barcode',
                ul: [
                    'It places the cropped area of the original page into a new PDF. It does not re-draw the page as a low-resolution image.',
                    'The output page is exactly the cropped size, with no scaling.',
                    'If a barcode is vector in your file it stays vector, and if it is an image it stays that image, untouched.',
                    'It cannot make a poor original barcode better, and nobody can promise that every barcode will scan on every printer.'
                ]
            },
            {
                h: 'How to keep the quality',
                ol: [
                    'Start from the original label PDF, not a screenshot or a photo.',
                    'Crop in the [Meesho](/meesho-label-cropper) or [Flipkart](/flipkart-label-cropper) cropper and check the preview. The barcode must be complete, with its quiet space around it.',
                    'Print at Actual size or 100% where you can. If you must fit to the paper, test the scan.',
                    'Do not use draft print mode. Raise the darkness if the bars look thin.',
                    'Print one label and scan it before the batch.'
                ]
            },
            {
                h: 'Meesho shipping label ka barcode blur kyu hota hai? (Hinglish)',
                lang: 'hi-Latn',
                p: [
                    'Crop karne se barcode blur nahi hota, kyunki tool original text aur barcode ko dobara draw ya resize nahi karta. Blur aksar in karanon se aata hai: print mein page ko zyada chhota ya bada scale karna, draft ya low print quality, kam darkness, dirty print head, ya screen par kam zoom mein dekhna.',
                    'Agar original Meesho PDF ka barcode hi low-quality image hai, to crop use behtar nahi bana sakta. Aise mein PDF dobara download karo. Pehle ek label print karke scan karo, phir baaki print karo.'
                ]
            },
            {
                h: 'Flipkart shipping label barcode scan nahi ho raha, kya kare? (Hinglish)',
                lang: 'hi-Latn',
                ol: [
                    'Dekho ki barcode poora print hua hai aur kisi side se kata nahi hai. Agar kata hai to margins None rakho aur preview mein crop check karo.',
                    'Scaling 100% ya Actual size ke paas rakho. Zyada chhota ya bada print scan mein dikkat deta hai.',
                    'Print darkness ya quality ek step badhao aur dobara print karo.',
                    'Thermal printer ka head saaf karo aur roll sahi tarah se lagi hai ye check karo.',
                    'Alag scanner ya app se scan karke dekho, taaki pata chale ki problem scanner mein to nahi.',
                    'Agar phir bhi na chale, to original PDF dobara download karo, crop karo aur ek label test print karo.'
                ]
            },
            {
                h: 'A practical example',
                p: [
                    'Example: a seller\'s Flipkart barcode failed to scan. The label was printed with "Shrink to printable area", so it came out at about 80%. After switching to Actual size, raising darkness a step and cleaning the head, the barcode scanned.'
                ]
            },
            {
                h: 'Common mistakes and fixes',
                ul: [
                    'Cropping a screenshot: the barcode is already a low-resolution picture. Use the original PDF.',
                    'Fit to page on a mismatched paper size: match the paper size to the roll.',
                    'Folding or taping over the barcode: keep it flat and clear.',
                    'Judging by screen zoom: a barcode looks soft at low zoom, so test the print.'
                ]
            }
        ],
        faq: [
            {
                q: 'Does the crop resample the PDF?',
                a: 'No. The cropped area is copied from the original page without resizing, and image streams are not changed.'
            },
            {
                q: 'Can you guarantee my barcode will scan?',
                a: 'No. Scanning depends on your original file, printer, label stock and scanner. Always scan-test one label first.'
            },
            {
                q: 'Should I use A4 or 4x6 for the best scan?',
                a: 'The paper size that matches your stock, with scaling close to 100%. See [printing on a 4x6 thermal printer](/blog/print-shipping-labels-on-4x6-thermal-printer).'
            }
        ],
        related: [
            'how-to-fix-shipping-label-printing-problems',
            'print-shipping-labels-on-4x6-thermal-printer',
            '4x6-thermal-label-cropper-guide'
        ]
    },
    {
        slug: '4x6-thermal-label-cropper-guide',
        category: 'Printing',
        minutes: 5,
        date: D,
        lang: 'en',
        covers: [
            19
        ],
        title: 'What Is the Best 4x6 Shipping Label Cropper for Thermal Printers?',
        seoTitle: 'Best 4x6 Shipping Label Cropper for Thermal Printers? | Label Cropper',
        description: 'What to look for in a 4x6 shipping label cropper for thermal printers, and where Label Cropper fits for Meesho and Flipkart sellers, including what it cannot do.',
        intro: 'There is no single best 4x6 label cropper for everyone, and we cannot verify claims about other tools. What you can do is check a cropper against the points below. Label Cropper is built for Meesho and Flipkart labels and meets some of them, but not all, and this guide says which.',
        sections: [
            {
                h: 'A checklist for a 4x6 thermal label cropper',
                ol: [
                    'Does it support your marketplace\'s current label layout?',
                    'Does it crop the original page instead of re-rendering it into an image, so barcodes stay sharp?',
                    'Does it show a preview before you print?',
                    'Does it tell you when it could not detect a label on a page?',
                    'Is it clear about the output size, rather than just saying "4x6"?',
                    'Does it keep your files on your device, or explain what it uploads?',
                    'Is it free of watermarks?'
                ]
            },
            {
                h: 'How Label Cropper scores on these points',
                ul: [
                    'Marketplaces: Meesho and Flipkart only, with automatic label detection and a manual crop area.',
                    'Quality: crops the original page without resizing, so original text and barcodes are kept.',
                    'Preview: yes, in your browser\'s PDF viewer.',
                    'Detection report: yes, it tells you how many pages used the fallback area.',
                    'Privacy: files are processed in your browser and not uploaded.',
                    'Price: free, no sign-up, no watermark.'
                ]
            },
            {
                h: 'What it does not do for 4x6',
                ul: [
                    'It does not resize the output to an exact 4x6 page. The page has the label\'s own size, and you set 4x6 paper and scaling in the print dialog.',
                    'It does not place several labels on one sheet.',
                    'It does not support other marketplaces.',
                    'It does not talk to your printer. It makes the PDF you print.'
                ]
            },
            {
                h: 'A practical example',
                p: [
                    'Example: a seller with a 4x6 thermal printer wants Flipkart and Meesho labels on one roll. They crop the Flipkart PDF in one run and the Meesho PDF in another, set the 4x6 paper size, test one label from each and print. If they needed exact 4x6 output pages, they would need a different tool for that step.'
                ]
            },
            {
                h: 'Common mistakes and fixes',
                ul: [
                    'Choosing a tool by the "4x6" claim alone: check what size it really outputs.',
                    'Skipping the printer test: scan one label first.',
                    'Using a screenshot as input: use the original PDF.'
                ]
            }
        ],
        faq: [
            {
                q: 'Does Label Cropper output exactly 4x6 pages?',
                a: 'No. It keeps the cropped label\'s own size. You choose 4x6 paper and scaling when printing.'
            },
            {
                q: 'Which printers does it work with?',
                a: 'It creates a normal PDF that any printer can print. We do not claim compatibility with specific thermal printer models, so test one label on yours.'
            },
            {
                q: 'Where do I start?',
                a: 'Pick your marketplace: [Meesho label cropper](/meesho-label-cropper) or [Flipkart label cropper](/flipkart-label-cropper).'
            }
        ],
        related: [
            'print-shipping-labels-on-4x6-thermal-printer',
            'shipping-label-barcode-quality',
            'meesho-pdf-to-4x6-label'
        ]
    }
];
}),
"[project]/src/guidePostsMeesho.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MEESHO_GUIDE_POSTS",
    ()=>MEESHO_GUIDE_POSTS
]);
// New Meesho guides. Every claim here is limited to what the app does (see cropper.js / labelLogic.js).
const D = '2026-11-03';
const MEESHO_GUIDE_POSTS = [
    {
        slug: 'meesho-label-cropper-guide',
        category: 'Meesho',
        minutes: 5,
        date: D,
        lang: 'en',
        cta: '/meesho-label-cropper#label-tool',
        covers: [
            2,
            3
        ],
        title: 'Free Meesho Label Cropper Online: What It Does and What It Does Not',
        seoTitle: 'Free Meesho Label Cropper Online: Features and Limits | Label Cropper',
        description: 'A plain guide to the free Meesho label cropper: what it crops, how SKU grouping works, and the limits to know before you print, such as no exact 4x6 resize.',
        intro: 'Yes, a free Meesho label cropper exists: Label Cropper on this site crops Meesho label PDFs in your browser with no sign-up and no watermark. This guide explains what it does, what it does not do, and how to check the result. To start straight away, open the [Meesho label cropper](/meesho-label-cropper).',
        sections: [
            {
                h: 'What the Meesho label cropper does',
                ul: [
                    'Finds the label on every page of a Meesho label PDF by reading the page text (it looks for headings such as "Customer Address" and "Product Details").',
                    'Crops each page to that label area. The invoice section that sits below the label is not visible in the cropped pages.',
                    'Accepts several Meesho PDFs in one run and merges all the cropped labels into one PDF.',
                    'Optionally groups labels by SKU and shows a SKU picklist with quantities that you can copy.',
                    'Shows a preview in your browser\'s PDF viewer before you download the file.',
                    'Runs entirely in your browser. The PDF is not uploaded to a Label Cropper server.'
                ]
            },
            {
                h: 'What it does not do',
                ul: [
                    'It does not resize the label to an exact 4x6 page. Each output page keeps the size of the cropped label, so you set the paper size and scaling when you print. See [Meesho PDF to 4x6](/blog/meesho-pdf-to-4x6-label).',
                    'It does not download labels from your Meesho account. You download the PDF yourself first.',
                    'It does not put several labels on one A4 sheet.',
                    'It does not read scanned or screenshot PDFs well, because detection depends on text inside the PDF.',
                    'It does not mix marketplaces. Crop Meesho and Flipkart files in separate runs.',
                    'It does not delete or skip pages. Every page of the PDF becomes one cropped page.'
                ]
            },
            {
                h: 'How to use it, in short',
                ol: [
                    'Open the [Meesho label cropper](/meesho-label-cropper) and make sure Meesho is selected.',
                    'Add your original label PDF or PDFs with drag and drop or Browse Files.',
                    'Keep "Auto-detect label position on every page" ticked. Tick "Group labels by SKU" only if you want SKU order.',
                    'Press Crop Labels, look through the preview, then press Download Cropped PDF. The file is named like Labels_Meesho_25.pdf, where the number is how many labels it contains.'
                ]
            },
            {
                h: 'Free Meesho label cropper online kahan milega? (Hinglish)',
                lang: 'hi-Latn',
                p: [
                    'Ye site hi free Meesho label cropper hai: croplabelfree.online par PDF daalo, Crop Labels dabao aur download karo. Sign-up ya watermark nahi hai, aur PDF aapke browser se bahar nahi jaati.',
                    'Meesho ka label cropper kaise kare? Tool mein Meesho select karo, seller panel se download ki hui original PDF upload karo, preview check karo aur cropped PDF download karo. Poori guide Hinglish mein yahan hai: [Meesho ka Label Cropper Kaise Kare](/blog/hinglish/meesho-label-cropper-kaise-kare).'
                ]
            },
            {
                h: 'A practical example',
                p: [
                    'Example: a seller downloads two Meesho label PDFs with 18 and 22 labels. They add both files, tick Group labels by SKU and crop. The result is one PDF with 40 pages, named Labels_Meesho_40.pdf, with same-SKU labels together and a picklist such as "KURTI-BLUE-M 6". Before printing, they open the preview and check pages from the start, middle and end for a complete barcode and address block.'
                ]
            },
            {
                h: 'Common mistakes and fixes',
                ul: [
                    'Selecting Flipkart for a Meesho file: the detector looks for the wrong text and falls back to a fixed crop area. Select Meesho and crop again.',
                    'Uploading a screenshot or a scanned copy: no text means no detection. Download the original PDF again.',
                    'Skipping the preview: check several pages, not only the first. If the tool reports pages it could not detect, adjust the crop area under Advanced crop settings.',
                    'Expecting a perfect 4x6 page: set the 4x6 paper size and scaling in the print dialog, then test one label.'
                ]
            }
        ],
        faq: [
            {
                q: 'Is there a limit on how many Meesho labels I can crop?',
                a: 'The tool does not apply its own label limit, but everything runs in your browser, so very large batches depend on your device\'s memory. If the page slows down, crop in smaller batches.'
            },
            {
                q: 'Do I need an account to use the Meesho label cropper?',
                a: 'No. There is no sign-up and no watermark on the cropped PDF.'
            },
            {
                q: 'Can I use the cropper for the Meesho invoice?',
                a: 'The tool crops the label area, so the invoice is not visible in the output. Keep your original PDF if you need the invoice.'
            }
        ],
        related: [
            'how-to-crop-meesho-shipping-label-pdf',
            'meesho-pdf-to-4x6-label',
            'meesho-bulk-label-cropping'
        ]
    },
    {
        slug: 'meesho-pdf-to-4x6-label',
        category: 'Meesho',
        minutes: 6,
        date: D,
        lang: 'en',
        cta: '/meesho-label-cropper#label-tool',
        covers: [
            4,
            5
        ],
        title: 'How to Convert a Meesho PDF Label Into 4x6 Format',
        seoTitle: 'Meesho PDF Label to 4x6: What Works and What Does Not | Label Cropper',
        description: 'Crop a Meesho label PDF, then print it on 4x6 (100x150 mm) stock. Learn what size the cropped label has, how the invoice stays out of view, and what to test first.',
        intro: 'LabelCrop does not convert a Meesho PDF into an exact 4x6 page. It crops the label out of the original page and keeps that label\'s own size, and you then choose 4x6 (100x150 mm) paper and the scaling in your print dialog. This guide shows the steps and the checks that matter. Start with the [Meesho label cropper](/meesho-label-cropper).',
        sections: [
            {
                h: 'Why a Meesho PDF is not 4x6 to begin with',
                p: [
                    'A Meesho label PDF is a full page. The shipping label is the top block, and the tax invoice sits underneath it. Printing the page as it is wastes most of the paper, which is why sellers crop it first.'
                ],
                fig: {
                    kind: 'meesho',
                    alt: 'Illustration of a page with the shipping label in the top part and the invoice area below it. An arrow points to a cropped page that contains only the label.',
                    caption: 'Illustration only: the label is kept, the invoice area below it is not visible in the cropped page.'
                }
            },
            {
                h: 'Steps: crop first, then print at 4x6',
                ol: [
                    'Crop the file in the [Meesho label cropper](/meesho-label-cropper) and download the cropped PDF.',
                    'Open the PDF in a PDF viewer and look at its page size in the document properties. This is the size you are printing from.',
                    'In the print dialog choose your printer and set paper size to 4x6 in (100x150 mm). If the size is missing, add a custom size in the printer driver.',
                    'Set margins to None or Minimum and turn off headers and footers.',
                    'Choose the scaling: Actual size if the label fits the page, or Fit to page if it does not. Check the orientation too.',
                    'Print only page 1, check all edges and scan the barcode, and only then print the batch.'
                ]
            },
            {
                h: 'What size is the cropped Meesho label?',
                p: [
                    'In the layout this tool is built for, the Meesho label is wider than it is tall, roughly 8 by 4.7 inches. A 4x6 roll is portrait, so the label may need to be rotated, and it will be scaled down to fit. A smaller print means a smaller barcode, which is why testing one label matters.',
                    'These sizes come from the layout the detector was measured on. Meesho can change its PDF layout, so trust the page size you see in your own cropped file.'
                ]
            },
            {
                h: 'How to remove the invoice from a Meesho shipping label PDF',
                id: 'invoice',
                p: [
                    'The tool has no button that deletes the invoice. Cropping does the job visually: each page is cut down to the label area, so the invoice below it does not show in the output.',
                    'On supported pages the label\'s bottom edge is found from the "TAX INVOICE" heading, or from "Product Details" if that heading is missing, so the invoice stays out of the crop.'
                ],
                ul: [
                    'The crop hides the rest of the page, it does not erase it. The new file still contains the original page content, clipped to the label. Do not use it to redact an invoice before sharing the file; use a PDF tool that removes content for that.',
                    'Your original PDF is not changed, and the invoice is not saved anywhere separately. Keep the original if you need the invoice.',
                    'Every page is cropped. If your PDF has pages that are not labels, remove them with a PDF tool you trust before cropping, or they will appear in the output.',
                    'If a page is not detected, a fixed fallback area is used. Check the preview for any part of the invoice or a clipped label.'
                ]
            },
            {
                h: 'A practical example',
                p: [
                    'Example: a seller crops a 25-page Meesho PDF and downloads Labels_Meesho_25.pdf. The viewer shows landscape pages. In the print dialog they pick 4x6, Fit to page, margins None, and print page 1. The barcode scans, so they print the other 24. Had it failed, they would raise print darkness before changing anything else.'
                ]
            },
            {
                h: 'Common mistakes and fixes',
                ul: [
                    'Printing with default margins: set margins to None or Minimum.',
                    'Choosing A4 paper for a 4x6 roll: the label prints tiny. Match the paper size to the roll.',
                    'Assuming the output is already 4x6: check the page size and scaling.',
                    'Printing the whole batch before a test: print and scan one label first.'
                ]
            }
        ],
        faq: [
            {
                q: 'Can LabelCrop make the Meesho label exactly 100x150 mm?',
                a: 'No. It keeps the cropped label\'s own size and does not stretch or resize it. Use your print dialog\'s paper size and scaling to fit the label onto 4x6 stock.'
            },
            {
                q: 'Will the invoice still be in my original PDF?',
                a: 'Yes. Cropping creates a new PDF and never edits the one you uploaded.'
            },
            {
                q: 'What if part of the invoice shows in my crop?',
                a: 'The page was probably not detected and used the fallback area. Check the undetected count after cropping, then adjust Left, Top, Width and Height under Advanced crop settings and crop again.'
            }
        ],
        related: [
            'meesho-thermal-printer-guide',
            'how-to-crop-meesho-shipping-label-pdf',
            '4x6-thermal-label-cropper-guide'
        ]
    },
    {
        slug: 'meesho-thermal-printer-guide',
        category: 'Meesho',
        minutes: 5,
        date: D,
        lang: 'hinglish',
        cta: '/meesho-label-cropper#label-tool',
        relatedH: 'Ye guides bhi padho',
        covers: [
            6,
            10
        ],
        title: 'Meesho Label Thermal Printer Par Kaise Print Kare (Crop Ke Baad PDF Print)',
        seoTitle: 'Meesho Label Thermal Printer Par Kaise Print Kare | Label Cropper',
        description: 'Meesho label ko thermal printer par print karne ka tarika, aur crop karne ke baad PDF kaise print kare: paper size, margins, scaling aur test label ke steps.',
        intro: 'Meesho label thermal printer par print karne ke liye pehle label PDF ko crop karo, phir cropped PDF ko apne PDF viewer mein kholkar sahi paper size aur scaling ke saath print karo. Neeche pura tarika diya hai. Crop karne ke liye [Meesho label cropper](/meesho-label-cropper) kholo.',
        sections: [
            {
                h: 'Meesho label thermal printer par kaise print kare',
                ol: [
                    '[Meesho label cropper](/meesho-label-cropper) mein original label PDF daalo aur Crop Labels dabao.',
                    'Preview mein check karo ki barcode aur address poora dikh raha hai, phir Download Cropped PDF dabao.',
                    'Downloaded PDF ko browser ya PDF viewer mein kholo aur Print dabao.',
                    'Printer mein apna thermal printer chuno. Paper size 4x6 inch (100x150 mm) rakho. Agar ye option nahi hai, to printer driver mein custom size banao.',
                    'Margins None ya Minimum rakho aur headers/footers band karo.',
                    'Scaling dhyan se chuno (neeche samjhaya hai) aur sirf page 1 print karo.',
                    'Barcode scan karke dekho. Sahi nikle tab baaki labels print karo.'
                ]
            },
            {
                h: 'Meesho label crop karne ke baad PDF kaise print kare',
                p: [
                    'Crop ke baad "Preview Result" se PDF browser ke apne viewer mein khulti hai, jahan se aap seedha print kar sakte ho. Ya "Download Cropped PDF" se file save karke kisi bhi PDF viewer se print karo. File ka naam Labels_Meesho_25.pdf jaisa hota hai, jahan number labels ki ginti hai.',
                    'Dhyan rahe: tool label ko 4x6 mein resize nahi karta. Cropped page ka size wahi hota hai jo label ka apna size hai, isliye 4x6 mein fit karna print dialog ka kaam hai.'
                ]
            },
            {
                h: 'Scaling aur orientation ka dhyan rakho',
                p: [
                    'Jis layout ke liye tool bana hai, usmein Meesho label chaude (landscape jaisa) hota hai, jabki 4x6 roll portrait hota hai. Isliye label ko ghumana (rotate) aur chhota karna pad sakta hai. Chhota print matlab chhota barcode, isliye ek label pehle test zaroor karo.',
                    'Agar "Actual size" par label kat raha hai to "Fit to page" try karo. Agar fit karne ke baad barcode scan nahi hota, to print darkness badhao aur dobara test karo.'
                ]
            },
            {
                h: 'Printer compatibility ke baare mein',
                p: [
                    'Hum kisi specific thermal printer model ki compatibility ka daava nahi karte, kyunki settings har driver mein alag hoti hain. Jo bhi printer ho, wahi steps follow karo aur ek test label print karo. Printer preset save kar lo taaki roz settings na badalni padein.'
                ]
            },
            {
                h: 'Ek practical example',
                p: [
                    'Udaharan: ek seller ne 30 labels crop kiye aur Labels_Meesho_30.pdf print ke liye kholi. Paper size 4x6, margins None, scaling Fit to page rakhi. Pehla label print kiya, barcode scan hua, to baaki 29 print kar diye.'
                ]
            },
            {
                h: 'Aam galtiyan aur unka solution',
                ul: [
                    'Paper size A4 rakhna: label bahut chhota print hota hai. Paper size roll ke hisaab se 4x6 rakho.',
                    'Margins default chhodna: label kat sakta hai ya shift ho sakta hai. None ya Minimum rakho.',
                    'Bina test ke poora batch print karna: pehle ek label print karke scan karo.',
                    'Screenshot ya scanned PDF crop karna: original PDF dobara download karo.'
                ]
            }
        ],
        faq: [
            {
                q: 'Kya cropped PDF seedha 4x6 aayegi?',
                a: 'Nahi. Cropped page label ke apne size ki hoti hai. 4x6 paper size aur scaling print dialog mein set karni padti hai.'
            },
            {
                q: 'Barcode scan nahi ho raha to kya kare?',
                a: 'Scaling, print darkness aur print head check karo. Poore steps [shipping label barcode quality](/blog/shipping-label-barcode-quality) guide mein hain.'
            },
            {
                q: 'Kya A4 printer par bhi print kar sakte hain?',
                a: 'Haan, PDF kisi bhi printer par print ho sakti hai. Scaling 100% ke paas rakho aur barcode scan karke test karo. Detail: [A4 paper par print](/blog/how-to-print-shipping-labels-on-a4-paper).'
            }
        ],
        related: [
            'meesho-pdf-to-4x6-label',
            'shipping-label-barcode-quality',
            'print-shipping-labels-on-4x6-thermal-printer'
        ]
    },
    {
        slug: 'meesho-bulk-label-cropping',
        category: 'Meesho',
        minutes: 5,
        date: D,
        lang: 'en',
        cta: '/meesho-label-cropper#label-tool',
        covers: [
            7,
            9
        ],
        title: 'How to Crop Multiple Meesho Shipping Labels at Once',
        seoTitle: 'Crop Multiple Meesho Shipping Labels at Once | Label Cropper',
        description: 'Crop many Meesho labels in one run: add several PDFs, merge them into one cropped PDF, optionally group by SKU, plus notes on getting the labels from Meesho.',
        intro: 'To crop multiple Meesho shipping labels at once, add all your Meesho label PDFs to the tool in one go. Every page of every file is cropped and the labels are merged into a single PDF. The [Meesho label cropper](/meesho-label-cropper) supports this, with one limit: only one marketplace per run.',
        sections: [
            {
                h: 'Steps to crop many Meesho labels together',
                ol: [
                    'Open the [Meesho label cropper](/meesho-label-cropper) and select Meesho.',
                    'Select several PDFs in the file picker, or drag them in together. You can also add files in several rounds. Each file appears in the list, and you can remove one with the bin icon.',
                    'Keep auto-detect on. Tick "Group labels by SKU" if you want same-SKU labels next to each other.',
                    'Press Crop Labels. All labels are merged into one PDF, shown in the preview.',
                    'Download the PDF and copy the SKU picklist if you want a packing list.'
                ]
            },
            {
                h: 'What the batch output looks like',
                ul: [
                    'One PDF with one page per label, named Labels_Meesho_<count>.pdf.',
                    'Without SKU grouping, pages follow the order of your files and their pages.',
                    'With SKU grouping, pages are sorted by SKU text and the picklist lists each SKU with its quantity. A label whose SKU cannot be read is listed as UNKNOWN.'
                ]
            },
            {
                h: 'How to download Meesho shipping labels from Supplier Panel',
                id: 'download',
                p: [
                    'Label Cropper cannot download labels from Meesho and we do not describe the Supplier Panel menus, because they can change and we cannot verify them here. Use the label download option in your Meesho supplier account and follow Meesho\'s own current help for the exact steps.',
                    'What matters for cropping is the file you end up with:'
                ],
                ul: [
                    'It should be the original label PDF, not a screenshot, photo or print-to-PDF of a screenshot.',
                    'It should be unlocked. A password-protected PDF cannot be read.',
                    'Keep Meesho files separate from Flipkart files.',
                    'If you download in several batches, add all the files to the tool together.'
                ]
            },
            {
                h: 'Check a large batch before you print',
                p: [
                    'Open the preview and look at pages from the start, middle and end. If the tool says labels were not detected on some pages, those used the fallback area, so check them closely. Make sure the page count matches the number of orders you expected.'
                ]
            },
            {
                h: 'If your browser slows down',
                p: [
                    'Everything runs on your device, so very large batches depend on its memory. If the page becomes slow, crop in two or three smaller batches and print them one after another.'
                ]
            },
            {
                h: 'A practical example',
                p: [
                    'Example: a seller has three Meesho PDFs from one day, with 12, 30 and 8 labels. They add all three, tick Group labels by SKU and crop. The output is Labels_Meesho_50.pdf. The preview shows 50 pages, same-SKU labels sit together and the picklist gives quantities for packing.'
                ]
            },
            {
                h: 'Common mistakes and fixes',
                ul: [
                    'Mixing Meesho and Flipkart files: crop them in separate runs with the right marketplace selected.',
                    'Cropping edited or merged PDFs: use original files where you can. Scaled merged files may still work, but check every page.',
                    'Not checking the page count: compare it with your order count.'
                ]
            }
        ],
        faq: [
            {
                q: 'Can I add more PDFs after the first ones?',
                a: 'Yes. Files are added to the list each time, until you press Crop Labels.'
            },
            {
                q: 'Are the labels sorted automatically?',
                a: 'Only if you tick Group labels by SKU. Otherwise the order of your files is kept.'
            },
            {
                q: 'Does bulk cropping upload my files?',
                a: 'No. All files are processed in your browser.'
            }
        ],
        related: [
            'meesho-label-cropper-guide',
            'how-to-crop-meesho-shipping-label-pdf',
            'flipkart-bulk-label-cropping'
        ]
    }
];
}),
"[project]/src/guides.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GUIDE_DATE",
    ()=>GUIDE_DATE,
    "alternatesFor",
    ()=>alternatesFor,
    "buildGeneratedPosts",
    ()=>buildGeneratedPosts,
    "enFaq",
    ()=>enFaq,
    "enSummary",
    ()=>enSummary,
    "guideCopy",
    ()=>guideCopy,
    "hubPath",
    ()=>hubPath,
    "pathFor",
    ()=>pathFor,
    "slugFor",
    ()=>slugFor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/platforms.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/langs/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guideLinks$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/guideLinks.js [app-rsc] (ecmascript)");
;
;
;
const GUIDE_DATE = '2026-11-03';
const slugFor = (lang, pid)=>lang.code === 'en' ? `how-to-crop-${pid}-shipping-label-pdf` : `${pid}-label-cropper${lang.suffix}`;
const pathFor = (lang, pid)=>lang.code === 'en' ? `/blog/${slugFor(lang, pid)}` : `/blog/${lang.code}/${slugFor(lang, pid)}`;
const hubPath = (lang)=>`/blog/${lang.code}`;
const guideCopy = (lang, pid)=>lang.t(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PLATFORMS"][pid].name, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PLATFORMS"][pid].auto);
// English Meesho and Flipkart guides are written by hand in blogPosts.js; every other language/platform pair is generated here.
const handWritten = (lang, pid)=>lang.code === 'en' && (pid === 'meesho' || pid === 'flipkart');
function buildPost(lang, pid) {
    const P = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PLATFORMS"][pid].name;
    const t = guideCopy(lang, pid);
    return {
        lang: lang.code,
        platform: pid,
        slug: slugFor(lang, pid),
        path: pathFor(lang, pid),
        category: P,
        minutes: 3,
        date: GUIDE_DATE,
        title: t.title,
        description: t.desc,
        summary: t.desc,
        intro: t.intro,
        sections: [
            {
                h: t.stepsH,
                ol: t.steps
            },
            {
                h: t.checkH,
                p: [
                    t.check
                ]
            },
            {
                h: t.modeH,
                p: [
                    t.mode
                ]
            }
        ],
        faq: t.faq.map(([q, a])=>({
                q,
                a
            })),
        resources: [],
        relatedLinks: [
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PLATFORM_ORDER"].filter((o)=>o !== pid).map((o)=>({
                    href: pathFor(lang, o),
                    title: guideCopy(lang, o).title
                })),
            // The detailed guides exist in English (and one in Hinglish), so only the Hinglish pages link to them.
            ...lang.code === 'hinglish' ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guideLinks$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GUIDE_LINKS"][pid].map(([title, href])=>({
                    href,
                    title
                })) : []
        ],
        relatedH: lang.code === 'hinglish' ? 'Ye guides bhi padho' : undefined
    };
}
function buildGeneratedPosts() {
    const out = [];
    for (const lang of __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LANGS"])for (const pid of __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PLATFORM_ORDER"])if (!handWritten(lang, pid)) out.push(buildPost(lang, pid));
    return out;
}
const enFaq = (pid)=>guideCopy(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LANG_BY_CODE"].en, pid).faq.map(([q, a])=>({
            q,
            a
        }));
const enSummary = (pid)=>guideCopy(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LANG_BY_CODE"].en, pid).desc;
function alternatesFor(pid, origin) {
    const list = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LANGS"].map((l)=>({
            hreflang: l.hreflang,
            href: `${origin}${pathFor(l, pid)}`
        }));
    list.push({
        hreflang: 'x-default',
        href: `${origin}${pathFor(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LANG_BY_CODE"].en, pid)}`
    });
    return list;
}
}),
"[project]/src/langs/index.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LANGS",
    ()=>LANGS,
    "LANG_BY_CODE",
    ()=>LANG_BY_CODE,
    "OTHER_LANGS",
    ()=>OTHER_LANGS
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$set1$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/langs/set1.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$set2$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/langs/set2.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$set3$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/langs/set3.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$set4$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/langs/set4.js [app-rsc] (ecmascript)");
;
;
;
;
const LANGS = [
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$set1$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["en"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$set1$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hinglish"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$set1$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hi"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$set1$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["bn"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$set2$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mr"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$set2$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["te"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$set2$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ta"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$set2$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gu"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$set3$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["kn"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$set3$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ml"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$set3$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pa"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$set3$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["or"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$set4$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["as"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$set4$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ur"]
];
const LANG_BY_CODE = Object.fromEntries(LANGS.map((l)=>[
        l.code,
        l
    ]));
const OTHER_LANGS = LANGS.filter((l)=>l.code !== 'en');
}),
"[project]/src/langs/set1.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Each language: ui strings + t(P, auto) -> page copy for platform name P.
// auto=true when the tool detects that marketplace's label automatically.
__turbopack_context__.s([
    "bn",
    ()=>bn,
    "en",
    ()=>en,
    "hi",
    ()=>hi,
    "hinglish",
    ()=>hinglish
]);
const en = {
    code: 'en',
    hreflang: 'en',
    locale: 'en_IN',
    dir: 'ltr',
    native: 'English',
    suffix: '',
    ui: {
        home: 'Home',
        blog: 'Blog',
        toc: 'In this guide',
        faqH: 'Frequently asked questions',
        ctaText: 'Ready to crop your labels?',
        ctaBtn: 'Open Label Cropper',
        relatedH: 'Guides for other marketplaces',
        readIn: 'Read this guide in another language',
        minRead: 'min read',
        published: 'Published',
        hubH: 'Shipping Label Cropper Guides',
        hubIntro: 'Guides for Meesho and Flipkart sellers.'
    },
    t: (P, auto)=>{
        const mode = auto ? `The tool finds the ${P} label on each page automatically. If a page is not detected, it tells you and uses the crop area in Advanced crop settings, so check the preview.` : `Automatic detection currently covers Flipkart and Meesho. For ${P}, open Advanced crop settings, set Left, Top, Width and Height as a percentage of the page, crop, and check the preview. The same area is used on every page.`;
        return {
            title: `How to Crop ${P} Shipping Labels: Free ${P} Label Cropper`,
            desc: `Free ${P} shipping label cropper. Crop ${P} label PDFs for 4x6 thermal printing, preview the result and download it. No signup, runs in your browser.`,
            h1: `How to Crop a ${P} Shipping Label PDF (Free ${P} Label Cropper)`,
            intro: `A ${P} label PDF often has extra white space or an invoice around the label. This free ${P} label cropper trims each page to the label so you can print it on a 4x6 thermal printer.`,
            stepsH: `How to crop a ${P} label`,
            steps: [
                `Select ${P} in the tool above.`,
                `Add the ${P} label PDF you downloaded from your seller panel. You can add several PDFs from the same marketplace.`,
                'Press Crop Labels and review every page in the preview.',
                'If it looks right, download the cropped PDF and print it.'
            ],
            checkH: 'Check before printing',
            check: 'On every page the barcode and the address must be complete. Print one label first and scan its barcode, then print the rest.',
            modeH: 'Auto-detect or manual crop',
            mode,
            faq: [
                [
                    `How do I crop a ${P} label?`,
                    `Select ${P}, upload the label PDF, press Crop Labels, check the preview and download the cropped PDF.`
                ],
                [
                    `Is there a free ${P} label cropper?`,
                    'Yes. This tool is free, needs no signup and adds no watermark.'
                ],
                [
                    `Does it crop the ${P} label automatically?`,
                    mode
                ],
                [
                    `Can I crop and sort ${P} labels by SKU in one go?`,
                    'Yes. Add several PDFs of one marketplace, tick Group labels by SKU and copy the SKU picklist. This needs readable SKU text in the PDF.'
                ],
                [
                    'Is my PDF uploaded to a server?',
                    'No. The PDF is read and cropped in your browser and is not sent to any server.'
                ]
            ]
        };
    }
};
const hinglish = {
    code: 'hinglish',
    hreflang: 'hi-Latn',
    locale: 'hi_IN',
    dir: 'ltr',
    native: 'Hinglish',
    suffix: '-kaise-kare',
    ui: {
        home: 'Home',
        blog: 'Blog',
        toc: 'Is guide mein',
        faqH: 'Aksar pooche jaane wale sawal (FAQ)',
        ctaText: 'Apne labels crop karne ke liye ready ho?',
        ctaBtn: 'Label Cropper kholo',
        relatedH: 'Dusre marketplace ki guides',
        readIn: 'Ye guide dusri language mein padho',
        minRead: 'min ka read',
        published: 'Published',
        hubH: 'Shipping Label Cropper Guides (Hinglish)',
        hubIntro: 'Meesho aur Flipkart sellers ke liye Hinglish mein label crop karne ki guides.'
    },
    t: (P, auto)=>{
        const mode = auto ? `Tool ${P} label ki jagah har page par apne-aap dhoondh leta hai. Agar koi page na mile to Advanced crop settings ka crop area use hota hai, isliye preview zaroor check karo.` : `Abhi auto-detect sirf Flipkart aur Meesho ke liye hai. ${P} ke liye Advanced crop settings mein Left, Top, Width, Height (page ke percent mein) khud set karo, crop karo aur preview mein check karo. Wahi area har page par lagta hai.`;
        return {
            title: `${P} ka Label Cropper Kaise Kare | Free ${P} Label Crop Tool`,
            desc: `${P} ka label cropper free mein use karo. ${P} shipping label PDF crop karne ka tarika, 4x6 thermal printer ke liye. No signup, file browser mein hi rehti hai.`,
            h1: `${P} ka Label Cropper Kaise Kare (Free Online Tool)`,
            intro: `${P} ke shipping label PDF mein label ke saath kaafi khali jagah ya invoice bhi hota hai. Is free tool se aap sirf label wala hissa crop karke 4x6 thermal printer par print kar sakte ho. Neeche ${P} label cropper karne ka tarika step by step diya hai.`,
            stepsH: `${P} label crop karne ka tarika`,
            steps: [
                `Upar tool mein ${P} select karo.`,
                `Seller panel se download ki hui ${P} label PDF upload karo. Ek hi marketplace ki kai PDF bhi add kar sakte ho.`,
                'Crop Labels dabao aur preview mein saare pages dekho.',
                'Sab sahi lage to cropped PDF download karo aur print karo.'
            ],
            checkH: 'Print se pehle check karo',
            check: 'Har page par barcode aur address poora dikhna chahiye. Pehle ek label print karke barcode scan karke dekho, phir baaki print karo.',
            modeH: 'Auto-detect ya manual crop',
            mode,
            faq: [
                [
                    `${P} ka label cropper kaise kare? (${P} label cropper karne ka tarika)`,
                    `Tool mein ${P} select karo, label PDF upload karo, Crop Labels dabao, preview dekho aur cropped PDF download karo.`
                ],
                [
                    `${P} ka label cropper do / free ${P} label cropper kahan milega?`,
                    `Ye page hi free ${P} label cropper hai. Bas PDF upload karo, crop karo aur download karo. Signup ki zaroorat nahi aur koi watermark nahi.`
                ],
                [
                    `Kya ${P} ka label apne-aap crop hota hai?`,
                    mode
                ],
                [
                    `Kya kai PDF ek saath crop karke SKU ke hisaab se sort kar sakte hain?`,
                    'Haan. Ek hi marketplace ki kai PDF add karo, Group labels by SKU tick karo aur SKU picklist copy karo. Iske liye PDF mein SKU ka text padhne layak hona chahiye.'
                ],
                [
                    'Kya meri PDF kisi server par upload hoti hai?',
                    'Nahi. PDF aapke browser mein hi padhi aur crop ki jaati hai, kisi server par nahi bheji jaati.'
                ]
            ]
        };
    }
};
const hi = {
    code: 'hi',
    hreflang: 'hi',
    locale: 'hi_IN',
    dir: 'ltr',
    native: 'हिन्दी',
    suffix: '',
    ui: {
        home: 'होम',
        blog: 'ब्लॉग',
        toc: 'इस गाइड में',
        faqH: 'अक्सर पूछे जाने वाले सवाल',
        ctaText: 'अपने लेबल क्रॉप करने के लिए तैयार हैं?',
        ctaBtn: 'Label Cropper खोलें',
        relatedH: 'दूसरे मार्केटप्लेस की गाइड',
        readIn: 'यह गाइड दूसरी भाषा में पढ़ें',
        minRead: 'मिनट पढ़ने का समय',
        published: 'प्रकाशित',
        hubH: 'शिपिंग लेबल क्रॉपर गाइड (हिन्दी)',
        hubIntro: 'Meesho और Flipkart सेलर्स के लिए हिन्दी में शिपिंग लेबल क्रॉप करने की गाइड।'
    },
    t: (P, auto)=>{
        const mode = auto ? `${P} के लेबल की जगह टूल हर पेज पर अपने-आप पहचान लेता है। अगर कोई पेज न मिले तो Advanced crop settings में क्रॉप एरिया बदलें और प्रीव्यू ज़रूर जाँचें।` : `अभी ऑटो-डिटेक्ट सिर्फ़ Flipkart और Meesho के लिए है। ${P} के लिए Advanced crop settings में Left, Top, Width, Height (पेज के प्रतिशत में) खुद सेट करें, क्रॉप करें और प्रीव्यू में जाँचें। वही एरिया हर पेज पर लगता है।`;
        return {
            title: `${P} लेबल क्रॉपर कैसे करें | मुफ़्त ${P} शिपिंग लेबल क्रॉप टूल`,
            desc: `${P} शिपिंग लेबल क्रॉपर मुफ़्त में इस्तेमाल करें। ${P} का लेबल PDF क्रॉप करके 4x6 थर्मल प्रिंटर के लिए तैयार करें। साइन-अप नहीं, फ़ाइल ब्राउज़र में ही रहती है।`,
            h1: `${P} का लेबल क्रॉपर कैसे करें (मुफ़्त ऑनलाइन टूल)`,
            intro: `${P} के शिपिंग लेबल PDF में लेबल के साथ काफ़ी खाली जगह या इनवॉइस भी होता है। इस मुफ़्त टूल से आप सिर्फ़ लेबल वाला हिस्सा क्रॉप करके 4x6 थर्मल प्रिंटर पर प्रिंट कर सकते हैं।`,
            stepsH: `${P} लेबल क्रॉप करने का तरीका`,
            steps: [
                `ऊपर टूल में ${P} चुनें।`,
                `अपने सेलर पैनल से डाउनलोड किया हुआ ${P} लेबल PDF अपलोड करें। एक ही मार्केटप्लेस की एक से ज़्यादा PDF भी जोड़ सकते हैं।`,
                '"Crop Labels" दबाएँ और प्रीव्यू में सारे पेज देखें।',
                'सब सही हो तो क्रॉप की हुई PDF डाउनलोड करें और प्रिंट करें।'
            ],
            checkH: 'प्रिंट से पहले जाँच करें',
            check: 'हर पेज पर बारकोड और पता पूरा दिखना चाहिए। पहले एक लेबल प्रिंट करके बारकोड स्कैन करके देखें, फिर बाकी प्रिंट करें।',
            modeH: 'ऑटो-डिटेक्ट या मैनुअल क्रॉप',
            mode,
            faq: [
                [
                    `${P} का लेबल क्रॉपर कैसे करें?`,
                    `टूल में ${P} चुनें, लेबल PDF अपलोड करें, "Crop Labels" दबाएँ, प्रीव्यू देखें और क्रॉप की हुई PDF डाउनलोड करें।`
                ],
                [
                    `क्या ${P} लेबल क्रॉपर मुफ़्त है?`,
                    'हाँ, यह पूरी तरह मुफ़्त है। साइन-अप की ज़रूरत नहीं और कोई वॉटरमार्क नहीं।'
                ],
                [
                    `क्या ${P} का लेबल अपने-आप क्रॉप होता है?`,
                    mode
                ],
                [
                    'क्या कई PDF एक साथ क्रॉप करके SKU के हिसाब से सॉर्ट कर सकते हैं?',
                    'हाँ। एक ही मार्केटप्लेस की कई PDF जोड़ें, "Group labels by SKU" चुनें और SKU picklist कॉपी करें। इसके लिए PDF में SKU का टेक्स्ट पढ़ने लायक होना चाहिए।'
                ],
                [
                    'क्या मेरी PDF किसी सर्वर पर अपलोड होती है?',
                    'नहीं। PDF आपके ब्राउज़र में ही पढ़ी और क्रॉप की जाती है, किसी सर्वर पर नहीं भेजी जाती।'
                ]
            ]
        };
    }
};
const bn = {
    code: 'bn',
    hreflang: 'bn',
    locale: 'bn_IN',
    dir: 'ltr',
    native: 'বাংলা',
    suffix: '',
    ui: {
        home: 'হোম',
        blog: 'ব্লগ',
        toc: 'এই গাইডে',
        faqH: 'প্রায়শ জিজ্ঞাসিত প্রশ্ন',
        ctaText: 'আপনার লেবেল ক্রপ করতে প্রস্তুত?',
        ctaBtn: 'Label Cropper খুলুন',
        relatedH: 'অন্য মার্কেটপ্লেসের গাইড',
        readIn: 'এই গাইড অন্য ভাষায় পড়ুন',
        minRead: 'মিনিটে পড়া যায়',
        published: 'প্রকাশিত',
        hubH: 'শিপিং লেবেল ক্রপার গাইড (বাংলা)',
        hubIntro: 'Meesho ও Flipkart বিক্রেতাদের জন্য বাংলায় শিপিং লেবেল ক্রপ করার গাইড।'
    },
    t: (P, auto)=>{
        const mode = auto ? `${P} লেবেলের জায়গা টুল প্রতিটি পৃষ্ঠায় নিজে থেকে খুঁজে নেয়। কোনো পৃষ্ঠা না পেলে Advanced crop settings-এ ক্রপ এরিয়া বদলান এবং প্রিভিউ অবশ্যই দেখে নিন।` : `এখন অটো-ডিটেক্ট শুধু Flipkart ও Meesho-র জন্য। ${P}-এর জন্য Advanced crop settings-এ Left, Top, Width, Height (পৃষ্ঠার শতাংশে) নিজে সেট করুন, ক্রপ করুন এবং প্রিভিউতে দেখুন। একই এরিয়া প্রতিটি পৃষ্ঠায় প্রযোজ্য হয়।`;
        return {
            title: `${P} লেবেল ক্রপার কীভাবে করবেন | বিনামূল্যে ${P} লেবেল ক্রপ টুল`,
            desc: `বিনামূল্যে ${P} শিপিং লেবেল ক্রপার। ${P} লেবেল PDF ক্রপ করে 4x6 থার্মাল প্রিন্টারের জন্য তৈরি করুন। সাইন-আপ লাগবে না, ফাইল ব্রাউজারেই থাকে।`,
            h1: `${P} লেবেল ক্রপার কীভাবে করবেন (বিনামূল্যে অনলাইন টুল)`,
            intro: `${P}-এর শিপিং লেবেল PDF-এ লেবেলের সঙ্গে অনেক ফাঁকা জায়গা বা ইনভয়েসও থাকে। এই বিনামূল্যের টুল দিয়ে শুধু লেবেলের অংশটুকু ক্রপ করে 4x6 থার্মাল প্রিন্টারে প্রিন্ট করতে পারবেন।`,
            stepsH: `${P} লেবেল ক্রপ করার পদ্ধতি`,
            steps: [
                `উপরের টুলে ${P} বেছে নিন।`,
                `সেলার প্যানেল থেকে ডাউনলোড করা ${P} লেবেল PDF আপলোড করুন। একই মার্কেটপ্লেসের একাধিক PDF-ও যোগ করা যায়।`,
                '"Crop Labels" চাপুন এবং প্রিভিউতে সব পৃষ্ঠা দেখুন।',
                'সব ঠিক থাকলে ক্রপ করা PDF ডাউনলোড করে প্রিন্ট করুন।'
            ],
            checkH: 'প্রিন্টের আগে যাচাই করুন',
            check: 'প্রতিটি পৃষ্ঠায় বারকোড ও ঠিকানা পুরোপুরি দেখা যেতে হবে। আগে একটি লেবেল প্রিন্ট করে বারকোড স্ক্যান করে দেখুন, তারপর বাকিগুলো প্রিন্ট করুন।',
            modeH: 'অটো-ডিটেক্ট বা ম্যানুয়াল ক্রপ',
            mode,
            faq: [
                [
                    `${P} লেবেল ক্রপার কীভাবে ব্যবহার করব?`,
                    `টুলে ${P} বেছে নিন, লেবেল PDF আপলোড করুন, "Crop Labels" চাপুন, প্রিভিউ দেখে ক্রপ করা PDF ডাউনলোড করুন।`
                ],
                [
                    `${P} লেবেল ক্রপার কি বিনামূল্যে?`,
                    'হ্যাঁ, এটি সম্পূর্ণ বিনামূল্যে। সাইন-আপ লাগে না, ওয়াটারমার্কও নেই।'
                ],
                [
                    `${P} লেবেল কি নিজে থেকে ক্রপ হয়?`,
                    mode
                ],
                [
                    'একাধিক PDF একসঙ্গে ক্রপ করে SKU অনুযায়ী সাজানো যায়?',
                    'হ্যাঁ। একই মার্কেটপ্লেসের একাধিক PDF যোগ করুন, "Group labels by SKU" বেছে নিন এবং SKU picklist কপি করুন। এর জন্য PDF-এ SKU লেখা পড়ার মতো থাকতে হবে।'
                ],
                [
                    'আমার PDF কি কোনো সার্ভারে আপলোড হয়?',
                    'না। PDF আপনার ব্রাউজারেই পড়া ও ক্রপ করা হয়, কোনো সার্ভারে পাঠানো হয় না।'
                ]
            ]
        };
    }
};
}),
"[project]/src/langs/set2.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "gu",
    ()=>gu,
    "mr",
    ()=>mr,
    "ta",
    ()=>ta,
    "te",
    ()=>te
]);
const mr = {
    code: 'mr',
    hreflang: 'mr',
    locale: 'mr_IN',
    dir: 'ltr',
    native: 'मराठी',
    suffix: '',
    ui: {
        home: 'होम',
        blog: 'ब्लॉग',
        toc: 'या मार्गदर्शकात',
        faqH: 'वारंवार विचारले जाणारे प्रश्न',
        ctaText: 'तुमचे लेबल क्रॉप करायला तयार आहात?',
        ctaBtn: 'Label Cropper उघडा',
        relatedH: 'इतर मार्केटप्लेसचे मार्गदर्शक',
        readIn: 'हे मार्गदर्शक दुसऱ्या भाषेत वाचा',
        minRead: 'मिनिटांचे वाचन',
        published: 'प्रकाशित',
        hubH: 'शिपिंग लेबल क्रॉपर मार्गदर्शक (मराठी)',
        hubIntro: 'Meesho आणि Flipkart विक्रेत्यांसाठी मराठीत शिपिंग लेबल क्रॉप करण्याचे मार्गदर्शक.'
    },
    t: (P, auto)=>{
        const mode = auto ? `${P} लेबलची जागा टूल प्रत्येक पानावर आपोआप ओळखते. एखादे पान सापडले नाही तर Advanced crop settings मध्ये क्रॉप एरिया बदला आणि प्रीव्ह्यू नक्की तपासा.` : `सध्या ऑटो-डिटेक्ट फक्त Flipkart आणि Meesho साठी आहे. ${P} साठी Advanced crop settings मध्ये Left, Top, Width, Height (पानाच्या टक्केवारीत) स्वतः सेट करा, क्रॉप करा आणि प्रीव्ह्यूमध्ये तपासा. तोच एरिया प्रत्येक पानावर लागतो.`;
        return {
            title: `${P} लेबल क्रॉपर कसे वापरावे | मोफत ${P} शिपिंग लेबल क्रॉप टूल`,
            desc: `मोफत ${P} शिपिंग लेबल क्रॉपर. ${P} लेबल PDF क्रॉप करून 4x6 थर्मल प्रिंटरसाठी तयार करा. साइन-अप नको, फाइल ब्राउझरमध्येच राहते.`,
            h1: `${P} लेबल क्रॉपर कसे वापरावे (मोफत ऑनलाइन टूल)`,
            intro: `${P} च्या शिपिंग लेबल PDF मध्ये लेबलसोबत बरीच रिकामी जागा किंवा इनव्हॉइस असते. या मोफत टूलने तुम्ही फक्त लेबलचा भाग क्रॉप करून 4x6 थर्मल प्रिंटरवर प्रिंट करू शकता.`,
            stepsH: `${P} लेबल क्रॉप करण्याची पद्धत`,
            steps: [
                `वरील टूलमध्ये ${P} निवडा.`,
                `तुमच्या सेलर पॅनेलमधून डाउनलोड केलेली ${P} लेबल PDF अपलोड करा. एकाच मार्केटप्लेसच्या एकापेक्षा जास्त PDF देखील जोडता येतात.`,
                '"Crop Labels" दाबा आणि प्रीव्ह्यूमध्ये सर्व पाने तपासा.',
                'सर्व बरोबर असेल तर क्रॉप केलेली PDF डाउनलोड करून प्रिंट करा.'
            ],
            checkH: 'प्रिंट करण्यापूर्वी तपासा',
            check: 'प्रत्येक पानावर बारकोड आणि पत्ता पूर्ण दिसला पाहिजे. आधी एक लेबल प्रिंट करून बारकोड स्कॅन करून पहा, मग बाकीचे प्रिंट करा.',
            modeH: 'ऑटो-डिटेक्ट किंवा मॅन्युअल क्रॉप',
            mode,
            faq: [
                [
                    `${P} लेबल क्रॉपर कसे वापरावे?`,
                    `टूलमध्ये ${P} निवडा, लेबल PDF अपलोड करा, "Crop Labels" दाबा, प्रीव्ह्यू तपासा आणि क्रॉप केलेली PDF डाउनलोड करा.`
                ],
                [
                    `${P} लेबल क्रॉपर मोफत आहे का?`,
                    'हो, हे पूर्णपणे मोफत आहे. साइन-अप करावे लागत नाही आणि वॉटरमार्क नाही.'
                ],
                [
                    `${P} चे लेबल आपोआप क्रॉप होते का?`,
                    mode
                ],
                [
                    'अनेक PDF एकत्र क्रॉप करून SKU नुसार लावता येतात का?',
                    'हो. एकाच मार्केटप्लेसच्या अनेक PDF जोडा, "Group labels by SKU" निवडा आणि SKU picklist कॉपी करा. त्यासाठी PDF मधील SKU मजकूर वाचता येण्यासारखा असावा.'
                ],
                [
                    'माझी PDF एखाद्या सर्व्हरवर अपलोड होते का?',
                    'नाही. PDF तुमच्या ब्राउझरमध्येच वाचली आणि क्रॉप केली जाते, कोणत्याही सर्व्हरवर पाठवली जात नाही.'
                ]
            ]
        };
    }
};
const te = {
    code: 'te',
    hreflang: 'te',
    locale: 'te_IN',
    dir: 'ltr',
    native: 'తెలుగు',
    suffix: '',
    ui: {
        home: 'హోమ్',
        blog: 'బ్లాగ్',
        toc: 'ఈ గైడ్‌లో',
        faqH: 'తరచుగా అడిగే ప్రశ్నలు',
        ctaText: 'మీ లేబుళ్లను క్రాప్ చేయడానికి సిద్ధంగా ఉన్నారా?',
        ctaBtn: 'Label Cropper తెరవండి',
        relatedH: 'ఇతర మార్కెట్‌ప్లేస్ గైడ్‌లు',
        readIn: 'ఈ గైడ్‌ను ఇతర భాషలో చదవండి',
        minRead: 'నిమిషాల పఠనం',
        published: 'ప్రచురించబడింది',
        hubH: 'షిప్పింగ్ లేబుల్ క్రాపర్ గైడ్‌లు (తెలుగు)',
        hubIntro: 'Meesho, Flipkart సెల్లర్ల కోసం తెలుగులో షిప్పింగ్ లేబుల్ క్రాప్ గైడ్‌లు.'
    },
    t: (P, auto)=>{
        const mode = auto ? `${P} లేబుల్ ఉన్న చోటును టూల్ ప్రతి పేజీలో ఆటోమేటిగ్గా గుర్తిస్తుంది. ఏదైనా పేజీ దొరక్కపోతే Advanced crop settingsలో క్రాప్ ఏరియాను మార్చి, ప్రివ్యూ తప్పక చూడండి.` : `ప్రస్తుతం ఆటో-డిటెక్ట్ Flipkart, Meeshoకి మాత్రమే ఉంది. ${P} కోసం Advanced crop settingsలో Left, Top, Width, Height (పేజీ శాతంలో) మీరే సెట్ చేసి, క్రాప్ చేసి, ప్రివ్యూలో చెక్ చేయండి. అదే ఏరియా ప్రతి పేజీకి వర్తిస్తుంది.`;
        return {
            title: `${P} లేబుల్ క్రాపర్ ఎలా వాడాలి | ఉచిత ${P} షిప్పింగ్ లేబుల్ క్రాప్ టూల్`,
            desc: `ఉచిత ${P} షిప్పింగ్ లేబుల్ క్రాపర్. ${P} లేబుల్ PDFను క్రాప్ చేసి 4x6 థర్మల్ ప్రింటర్‌కు సిద్ధం చేయండి. సైన్-అప్ అవసరం లేదు, ఫైల్ బ్రౌజర్‌లోనే ఉంటుంది.`,
            h1: `${P} లేబుల్ క్రాపర్ ఎలా వాడాలి (ఉచిత ఆన్‌లైన్ టూల్)`,
            intro: `${P} షిప్పింగ్ లేబుల్ PDFలో లేబుల్‌తో పాటు చాలా ఖాళీ స్థలం లేదా ఇన్వాయిస్ కూడా ఉంటుంది. ఈ ఉచిత టూల్‌తో లేబుల్ భాగాన్ని మాత్రమే క్రాప్ చేసి 4x6 థర్మల్ ప్రింటర్‌లో ప్రింట్ చేయవచ్చు.`,
            stepsH: `${P} లేబుల్ క్రాప్ చేసే విధానం`,
            steps: [
                `పై టూల్‌లో ${P} ఎంచుకోండి.`,
                `మీ సెల్లర్ ప్యానెల్ నుండి డౌన్‌లోడ్ చేసిన ${P} లేబుల్ PDFను అప్‌లోడ్ చేయండి. ఒకే మార్కెట్‌ప్లేస్‌కు చెందిన అనేక PDFలను కూడా చేర్చవచ్చు.`,
                '"Crop Labels" నొక్కి, ప్రివ్యూలో అన్ని పేజీలను చూడండి.',
                'అన్నీ సరిగా ఉంటే క్రాప్ చేసిన PDFను డౌన్‌లోడ్ చేసి ప్రింట్ చేయండి.'
            ],
            checkH: 'ప్రింట్ చేసే ముందు తనిఖీ చేయండి',
            check: 'ప్రతి పేజీలో బార్‌కోడ్, చిరునామా పూర్తిగా కనిపించాలి. ముందు ఒక లేబుల్ ప్రింట్ చేసి బార్‌కోడ్ స్కాన్ చేసి చూడండి, తర్వాత మిగతావి ప్రింట్ చేయండి.',
            modeH: 'ఆటో-డిటెక్ట్ లేదా మాన్యువల్ క్రాప్',
            mode,
            faq: [
                [
                    `${P} లేబుల్ క్రాపర్ ఎలా వాడాలి?`,
                    `టూల్‌లో ${P} ఎంచుకోండి, లేబుల్ PDF అప్‌లోడ్ చేయండి, "Crop Labels" నొక్కండి, ప్రివ్యూ చూసి క్రాప్ చేసిన PDFను డౌన్‌లోడ్ చేయండి.`
                ],
                [
                    `${P} లేబుల్ క్రాపర్ ఉచితమేనా?`,
                    'అవును, ఇది పూర్తిగా ఉచితం. సైన్-అప్ అవసరం లేదు, వాటర్‌మార్క్ ఉండదు.'
                ],
                [
                    `${P} లేబుల్ ఆటోమేటిగ్గా క్రాప్ అవుతుందా?`,
                    mode
                ],
                [
                    'అనేక PDFలను కలిపి క్రాప్ చేసి SKU ప్రకారం సార్ట్ చేయవచ్చా?',
                    'అవును. ఒకే మార్కెట్‌ప్లేస్ PDFలను చేర్చి, "Group labels by SKU" ఎంచుకుని, SKU picklist కాపీ చేయండి. దీనికి PDFలో SKU టెక్స్ట్ చదవగలిగేలా ఉండాలి.'
                ],
                [
                    'నా PDF ఏదైనా సర్వర్‌కు అప్‌లోడ్ అవుతుందా?',
                    'లేదు. PDF మీ బ్రౌజర్‌లోనే చదివి క్రాప్ చేయబడుతుంది, ఏ సర్వర్‌కూ పంపబడదు.'
                ]
            ]
        };
    }
};
const ta = {
    code: 'ta',
    hreflang: 'ta',
    locale: 'ta_IN',
    dir: 'ltr',
    native: 'தமிழ்',
    suffix: '',
    ui: {
        home: 'முகப்பு',
        blog: 'வலைப்பதிவு',
        toc: 'இந்த வழிகாட்டியில்',
        faqH: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
        ctaText: 'உங்கள் லேபிள்களை க்ராப் செய்யத் தயாரா?',
        ctaBtn: 'Label Cropper திறக்கவும்',
        relatedH: 'பிற மார்க்கெட்பிளேஸ் வழிகாட்டிகள்',
        readIn: 'இந்த வழிகாட்டியை வேறு மொழியில் படிக்கவும்',
        minRead: 'நிமிட வாசிப்பு',
        published: 'வெளியிடப்பட்டது',
        hubH: 'ஷிப்பிங் லேபிள் க்ராப்பர் வழிகாட்டிகள் (தமிழ்)',
        hubIntro: 'Meesho, Flipkart விற்பனையாளர்களுக்கான தமிழ் ஷிப்பிங் லேபிள் க்ராப் வழிகாட்டிகள்.'
    },
    t: (P, auto)=>{
        const mode = auto ? `${P} லேபிள் இருக்கும் இடத்தை டூல் ஒவ்வொரு பக்கத்திலும் தானாகக் கண்டறியும். ஏதேனும் பக்கம் கிடைக்காவிட்டால் Advanced crop settings-இல் க்ராப் பகுதியை மாற்றி, முன்னோட்டத்தை அவசியம் பாருங்கள்.` : `தற்போது தானியங்கி கண்டறிதல் Flipkart மற்றும் Meesho-க்கு மட்டுமே உள்ளது. ${P}-க்கு Advanced crop settings-இல் Left, Top, Width, Height மதிப்புகளை (பக்கத்தின் சதவீதத்தில்) நீங்களே அமைத்து, க்ராப் செய்து, முன்னோட்டத்தில் சரிபாருங்கள். அதே பகுதி ஒவ்வொரு பக்கத்திற்கும் பொருந்தும்.`;
        return {
            title: `${P} லேபிள் க்ராப்பர் பயன்படுத்துவது எப்படி | இலவச ${P} ஷிப்பிங் லேபிள் க்ராப் டூல்`,
            desc: `இலவச ${P} ஷிப்பிங் லேபிள் க்ராப்பர். ${P} லேபிள் PDF-ஐ க்ராப் செய்து 4x6 தெர்மல் பிரிண்டருக்குத் தயார் செய்யுங்கள். சைன்-அப் தேவையில்லை, கோப்பு உலாவியிலேயே இருக்கும்.`,
            h1: `${P} லேபிள் க்ராப்பர் பயன்படுத்துவது எப்படி (இலவச ஆன்லைன் டூல்)`,
            intro: `${P} ஷிப்பிங் லேபிள் PDF-இல் லேபிளுடன் நிறைய காலி இடமும் இன்வாய்ஸும் இருக்கும். இந்த இலவச டூல் மூலம் லேபிள் பகுதியை மட்டும் க்ராப் செய்து 4x6 தெர்மல் பிரிண்டரில் பிரிண்ட் செய்யலாம்.`,
            stepsH: `${P} லேபிளை க்ராப் செய்யும் முறை`,
            steps: [
                `மேலே உள்ள டூலில் ${P} என்பதைத் தேர்ந்தெடுக்கவும்.`,
                `உங்கள் செல்லர் பேனலில் இருந்து பதிவிறக்கிய ${P} லேபிள் PDF-ஐப் பதிவேற்றவும். ஒரே மார்க்கெட்பிளேஸின் பல PDF-களையும் சேர்க்கலாம்.`,
                '"Crop Labels" அழுத்தி, முன்னோட்டத்தில் எல்லாப் பக்கங்களையும் பாருங்கள்.',
                'எல்லாம் சரியாக இருந்தால் க்ராப் செய்த PDF-ஐப் பதிவிறக்கி பிரிண்ட் செய்யுங்கள்.'
            ],
            checkH: 'பிரிண்ட் செய்வதற்கு முன் சரிபார்க்கவும்',
            check: 'ஒவ்வொரு பக்கத்திலும் பார்கோடும் முகவரியும் முழுமையாகத் தெரிய வேண்டும். முதலில் ஒரு லேபிளை பிரிண்ட் செய்து பார்கோடை ஸ்கேன் செய்து பாருங்கள், பிறகு மற்றவற்றை பிரிண்ட் செய்யுங்கள்.',
            modeH: 'தானியங்கி கண்டறிதல் அல்லது கைமுறை க்ராப்',
            mode,
            faq: [
                [
                    `${P} லேபிள் க்ராப்பரை எப்படிப் பயன்படுத்துவது?`,
                    `டூலில் ${P} தேர்ந்தெடுத்து, லேபிள் PDF-ஐப் பதிவேற்றி, "Crop Labels" அழுத்தி, முன்னோட்டம் பார்த்து க்ராப் செய்த PDF-ஐப் பதிவிறக்குங்கள்.`
                ],
                [
                    `${P} லேபிள் க்ராப்பர் இலவசமா?`,
                    'ஆம், இது முழுக்க இலவசம். சைன்-அப் தேவையில்லை, வாட்டர்மார்க்கும் இல்லை.'
                ],
                [
                    `${P} லேபிள் தானாக க்ராப் ஆகுமா?`,
                    mode
                ],
                [
                    'பல PDF-களை ஒன்றாக க்ராப் செய்து SKU வாரியாக வரிசைப்படுத்த முடியுமா?',
                    'முடியும். ஒரே மார்க்கெட்பிளேஸின் PDF-களைச் சேர்த்து, "Group labels by SKU" தேர்ந்தெடுத்து, SKU picklist-ஐ நகலெடுக்கலாம். இதற்கு PDF-இல் SKU உரை படிக்கக்கூடியதாக இருக்க வேண்டும்.'
                ],
                [
                    'என் PDF ஏதேனும் சர்வருக்குப் பதிவேற்றப்படுமா?',
                    'இல்லை. PDF உங்கள் உலாவியிலேயே படிக்கப்பட்டு க்ராப் செய்யப்படுகிறது, எந்த சர்வருக்கும் அனுப்பப்படாது.'
                ]
            ]
        };
    }
};
const gu = {
    code: 'gu',
    hreflang: 'gu',
    locale: 'gu_IN',
    dir: 'ltr',
    native: 'ગુજરાતી',
    suffix: '',
    ui: {
        home: 'હોમ',
        blog: 'બ્લોગ',
        toc: 'આ માર્ગદર્શિકામાં',
        faqH: 'વારંવાર પૂછાતા પ્રશ્નો',
        ctaText: 'તમારા લેબલ ક્રોપ કરવા તૈયાર છો?',
        ctaBtn: 'Label Cropper ખોલો',
        relatedH: 'અન્ય માર્કેટપ્લેસની માર્ગદર્શિકાઓ',
        readIn: 'આ માર્ગદર્શિકા બીજી ભાષામાં વાંચો',
        minRead: 'મિનિટનું વાંચન',
        published: 'પ્રકાશિત',
        hubH: 'શિપિંગ લેબલ ક્રોપર માર્ગદર્શિકાઓ (ગુજરાતી)',
        hubIntro: 'Meesho અને Flipkart સેલર્સ માટે ગુજરાતીમાં શિપિંગ લેબલ ક્રોપ કરવાની માર્ગદર્શિકાઓ.'
    },
    t: (P, auto)=>{
        const mode = auto ? `${P} લેબલની જગ્યા ટૂલ દરેક પેજ પર આપમેળે ઓળખી લે છે. કોઈ પેજ ન મળે તો Advanced crop settings માં ક્રોપ એરિયા બદલો અને પ્રીવ્યૂ જરૂર તપાસો.` : `હાલમાં ઓટો-ડિટેક્ટ ફક્ત Flipkart અને Meesho માટે છે. ${P} માટે Advanced crop settings માં Left, Top, Width, Height (પેજની ટકાવારીમાં) જાતે સેટ કરો, ક્રોપ કરો અને પ્રીવ્યૂમાં તપાસો. એ જ એરિયા દરેક પેજ પર લાગુ પડે છે.`;
        return {
            title: `${P} લેબલ ક્રોપર કેવી રીતે વાપરવું | મફત ${P} શિપિંગ લેબલ ક્રોપ ટૂલ`,
            desc: `મફત ${P} શિપિંગ લેબલ ક્રોપર. ${P} લેબલ PDF ક્રોપ કરીને 4x6 થર્મલ પ્રિન્ટર માટે તૈયાર કરો. સાઇન-અપ જરૂરી નથી, ફાઇલ બ્રાઉઝરમાં જ રહે છે.`,
            h1: `${P} લેબલ ક્રોપર કેવી રીતે વાપરવું (મફત ઓનલાઇન ટૂલ)`,
            intro: `${P} ની શિપિંગ લેબલ PDF માં લેબલ સાથે ઘણી ખાલી જગ્યા અથવા ઇન્વોઇસ પણ હોય છે. આ મફત ટૂલથી તમે ફક્ત લેબલનો ભાગ ક્રોપ કરીને 4x6 થર્મલ પ્રિન્ટર પર પ્રિન્ટ કરી શકો છો.`,
            stepsH: `${P} લેબલ ક્રોપ કરવાની રીત`,
            steps: [
                `ઉપરના ટૂલમાં ${P} પસંદ કરો.`,
                `તમારા સેલર પેનલમાંથી ડાઉનલોડ કરેલી ${P} લેબલ PDF અપલોડ કરો. એક જ માર્કેટપ્લેસની એકથી વધુ PDF પણ ઉમેરી શકાય છે.`,
                '"Crop Labels" દબાવો અને પ્રીવ્યૂમાં બધાં પેજ તપાસો.',
                'બધું બરાબર હોય તો ક્રોપ કરેલી PDF ડાઉનલોડ કરીને પ્રિન્ટ કરો.'
            ],
            checkH: 'પ્રિન્ટ કરતા પહેલાં તપાસો',
            check: 'દરેક પેજ પર બારકોડ અને સરનામું પૂરું દેખાવું જોઈએ. પહેલાં એક લેબલ પ્રિન્ટ કરીને બારકોડ સ્કેન કરી જુઓ, પછી બાકીના પ્રિન્ટ કરો.',
            modeH: 'ઓટો-ડિટેક્ટ અથવા મેન્યુઅલ ક્રોપ',
            mode,
            faq: [
                [
                    `${P} લેબલ ક્રોપર કેવી રીતે વાપરવું?`,
                    `ટૂલમાં ${P} પસંદ કરો, લેબલ PDF અપલોડ કરો, "Crop Labels" દબાવો, પ્રીવ્યૂ જોઈને ક્રોપ કરેલી PDF ડાઉનલોડ કરો.`
                ],
                [
                    `${P} લેબલ ક્રોપર મફત છે?`,
                    'હા, આ સંપૂર્ણ મફત છે. સાઇન-અપ કરવાની જરૂર નથી અને વોટરમાર્ક નથી.'
                ],
                [
                    `${P} નું લેબલ આપમેળે ક્રોપ થાય છે?`,
                    mode
                ],
                [
                    'ઘણી PDF સાથે ક્રોપ કરીને SKU પ્રમાણે ગોઠવી શકાય?',
                    'હા. એક જ માર્કેટપ્લેસની ઘણી PDF ઉમેરો, "Group labels by SKU" પસંદ કરો અને SKU picklist કૉપિ કરો. તેના માટે PDF માં SKU લખાણ વાંચી શકાય તેવું હોવું જોઈએ.'
                ],
                [
                    'મારી PDF કોઈ સર્વર પર અપલોડ થાય છે?',
                    'ના. PDF તમારા બ્રાઉઝરમાં જ વાંચીને ક્રોપ થાય છે, કોઈ સર્વર પર મોકલાતી નથી.'
                ]
            ]
        };
    }
};
}),
"[project]/src/langs/set3.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "kn",
    ()=>kn,
    "ml",
    ()=>ml,
    "or",
    ()=>or,
    "pa",
    ()=>pa
]);
const kn = {
    code: 'kn',
    hreflang: 'kn',
    locale: 'kn_IN',
    dir: 'ltr',
    native: 'ಕನ್ನಡ',
    suffix: '',
    ui: {
        home: 'ಮುಖಪುಟ',
        blog: 'ಬ್ಲಾಗ್',
        toc: 'ಈ ಮಾರ್ಗದರ್ಶಿಯಲ್ಲಿ',
        faqH: 'ಪದೇ ಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು',
        ctaText: 'ನಿಮ್ಮ ಲೇಬಲ್‌ಗಳನ್ನು ಕ್ರಾಪ್ ಮಾಡಲು ಸಿದ್ಧರಿದ್ದೀರಾ?',
        ctaBtn: 'Label Cropper ತೆರೆಯಿರಿ',
        relatedH: 'ಇತರ ಮಾರುಕಟ್ಟೆಗಳ ಮಾರ್ಗದರ್ಶಿಗಳು',
        readIn: 'ಈ ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಬೇರೆ ಭಾಷೆಯಲ್ಲಿ ಓದಿ',
        minRead: 'ನಿಮಿಷದ ಓದು',
        published: 'ಪ್ರಕಟಿಸಲಾಗಿದೆ',
        hubH: 'ಶಿಪ್ಪಿಂಗ್ ಲೇಬಲ್ ಕ್ರಾಪರ್ ಮಾರ್ಗದರ್ಶಿಗಳು (ಕನ್ನಡ)',
        hubIntro: 'Meesho ಮತ್ತು Flipkart ಮಾರಾಟಗಾರರಿಗಾಗಿ ಕನ್ನಡದಲ್ಲಿ ಶಿಪ್ಪಿಂಗ್ ಲೇಬಲ್ ಕ್ರಾಪ್ ಮಾರ್ಗದರ್ಶಿಗಳು.'
    },
    t: (P, auto)=>{
        const mode = auto ? `${P} ಲೇಬಲ್ ಇರುವ ಜಾಗವನ್ನು ಟೂಲ್ ಪ್ರತಿ ಪುಟದಲ್ಲಿ ತಾನಾಗಿಯೇ ಗುರುತಿಸುತ್ತದೆ. ಯಾವುದಾದರೂ ಪುಟ ಸಿಗದಿದ್ದರೆ Advanced crop settings ನಲ್ಲಿ ಕ್ರಾಪ್ ಪ್ರದೇಶವನ್ನು ಬದಲಿಸಿ, ಪ್ರಿವ್ಯೂ ಖಂಡಿತ ಪರಿಶೀಲಿಸಿ.` : `ಸದ್ಯ ಆಟೋ-ಡಿಟೆಕ್ಟ್ Flipkart ಮತ್ತು Meesho ಗೆ ಮಾತ್ರ ಇದೆ. ${P} ಗಾಗಿ Advanced crop settings ನಲ್ಲಿ Left, Top, Width, Height (ಪುಟದ ಶೇಕಡಾದಲ್ಲಿ) ನೀವೇ ಹೊಂದಿಸಿ, ಕ್ರಾಪ್ ಮಾಡಿ, ಪ್ರಿವ್ಯೂನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ. ಅದೇ ಪ್ರದೇಶ ಪ್ರತಿ ಪುಟಕ್ಕೂ ಅನ್ವಯಿಸುತ್ತದೆ.`;
        return {
            title: `${P} ಲೇಬಲ್ ಕ್ರಾಪರ್ ಬಳಸುವುದು ಹೇಗೆ | ಉಚಿತ ${P} ಶಿಪ್ಪಿಂಗ್ ಲೇಬಲ್ ಕ್ರಾಪ್ ಟೂಲ್`,
            desc: `ಉಚಿತ ${P} ಶಿಪ್ಪಿಂಗ್ ಲೇಬಲ್ ಕ್ರಾಪರ್. ${P} ಲೇಬಲ್ PDF ಅನ್ನು ಕ್ರಾಪ್ ಮಾಡಿ 4x6 ಥರ್ಮಲ್ ಪ್ರಿಂಟರ್‌ಗೆ ಸಿದ್ಧಪಡಿಸಿ. ಸೈನ್-ಅಪ್ ಬೇಡ, ಫೈಲ್ ಬ್ರೌಸರ್‌ನಲ್ಲಿಯೇ ಇರುತ್ತದೆ.`,
            h1: `${P} ಲೇಬಲ್ ಕ್ರಾಪರ್ ಬಳಸುವುದು ಹೇಗೆ (ಉಚಿತ ಆನ್‌ಲೈನ್ ಟೂಲ್)`,
            intro: `${P} ಶಿಪ್ಪಿಂಗ್ ಲೇಬಲ್ PDF ನಲ್ಲಿ ಲೇಬಲ್ ಜೊತೆಗೆ ಬಹಳಷ್ಟು ಖಾಲಿ ಜಾಗ ಅಥವಾ ಇನ್‌ವಾಯ್ಸ್ ಕೂಡ ಇರುತ್ತದೆ. ಈ ಉಚಿತ ಟೂಲ್‌ನಿಂದ ಲೇಬಲ್ ಭಾಗವನ್ನು ಮಾತ್ರ ಕ್ರಾಪ್ ಮಾಡಿ 4x6 ಥರ್ಮಲ್ ಪ್ರಿಂಟರ್‌ನಲ್ಲಿ ಪ್ರಿಂಟ್ ಮಾಡಬಹುದು.`,
            stepsH: `${P} ಲೇಬಲ್ ಕ್ರಾಪ್ ಮಾಡುವ ವಿಧಾನ`,
            steps: [
                `ಮೇಲಿನ ಟೂಲ್‌ನಲ್ಲಿ ${P} ಆಯ್ಕೆಮಾಡಿ.`,
                `ನಿಮ್ಮ ಸೆಲ್ಲರ್ ಪ್ಯಾನೆಲ್‌ನಿಂದ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿದ ${P} ಲೇಬಲ್ PDF ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. ಒಂದೇ ಮಾರುಕಟ್ಟೆಯ ಹಲವು PDF ಗಳನ್ನೂ ಸೇರಿಸಬಹುದು.`,
                '"Crop Labels" ಒತ್ತಿ, ಪ್ರಿವ್ಯೂನಲ್ಲಿ ಎಲ್ಲಾ ಪುಟಗಳನ್ನು ನೋಡಿ.',
                'ಎಲ್ಲವೂ ಸರಿಯಾಗಿದ್ದರೆ ಕ್ರಾಪ್ ಮಾಡಿದ PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಪ್ರಿಂಟ್ ಮಾಡಿ.'
            ],
            checkH: 'ಪ್ರಿಂಟ್ ಮಾಡುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ',
            check: 'ಪ್ರತಿ ಪುಟದಲ್ಲೂ ಬಾರ್‌ಕೋಡ್ ಮತ್ತು ವಿಳಾಸ ಪೂರ್ಣವಾಗಿ ಕಾಣಬೇಕು. ಮೊದಲು ಒಂದು ಲೇಬಲ್ ಪ್ರಿಂಟ್ ಮಾಡಿ ಬಾರ್‌ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ನೋಡಿ, ನಂತರ ಉಳಿದವನ್ನು ಪ್ರಿಂಟ್ ಮಾಡಿ.',
            modeH: 'ಆಟೋ-ಡಿಟೆಕ್ಟ್ ಅಥವಾ ಮ್ಯಾನುವಲ್ ಕ್ರಾಪ್',
            mode,
            faq: [
                [
                    `${P} ಲೇಬಲ್ ಕ್ರಾಪರ್ ಬಳಸುವುದು ಹೇಗೆ?`,
                    `ಟೂಲ್‌ನಲ್ಲಿ ${P} ಆಯ್ಕೆಮಾಡಿ, ಲೇಬಲ್ PDF ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, "Crop Labels" ಒತ್ತಿ, ಪ್ರಿವ್ಯೂ ನೋಡಿ ಕ್ರಾಪ್ ಮಾಡಿದ PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.`
                ],
                [
                    `${P} ಲೇಬಲ್ ಕ್ರಾಪರ್ ಉಚಿತವೇ?`,
                    'ಹೌದು, ಇದು ಸಂಪೂರ್ಣ ಉಚಿತ. ಸೈನ್-ಅಪ್ ಅಗತ್ಯವಿಲ್ಲ, ವಾಟರ್‌ಮಾರ್ಕ್ ಇಲ್ಲ.'
                ],
                [
                    `${P} ಲೇಬಲ್ ತಾನಾಗಿ ಕ್ರಾಪ್ ಆಗುತ್ತದೆಯೇ?`,
                    mode
                ],
                [
                    'ಹಲವು PDF ಗಳನ್ನು ಒಟ್ಟಿಗೆ ಕ್ರಾಪ್ ಮಾಡಿ SKU ಪ್ರಕಾರ ಜೋಡಿಸಬಹುದೇ?',
                    'ಹೌದು. ಒಂದೇ ಮಾರುಕಟ್ಟೆಯ PDF ಗಳನ್ನು ಸೇರಿಸಿ, "Group labels by SKU" ಆಯ್ಕೆಮಾಡಿ, SKU picklist ನಕಲಿಸಿ. ಇದಕ್ಕೆ PDF ನಲ್ಲಿ SKU ಪಠ್ಯ ಓದಲು ಸಾಧ್ಯವಾಗಿರಬೇಕು.'
                ],
                [
                    'ನನ್ನ PDF ಯಾವುದಾದರೂ ಸರ್ವರ್‌ಗೆ ಅಪ್‌ಲೋಡ್ ಆಗುತ್ತದೆಯೇ?',
                    'ಇಲ್ಲ. PDF ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿಯೇ ಓದಿ ಕ್ರಾಪ್ ಮಾಡಲಾಗುತ್ತದೆ, ಯಾವುದೇ ಸರ್ವರ್‌ಗೆ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.'
                ]
            ]
        };
    }
};
const ml = {
    code: 'ml',
    hreflang: 'ml',
    locale: 'ml_IN',
    dir: 'ltr',
    native: 'മലയാളം',
    suffix: '',
    ui: {
        home: 'ഹോം',
        blog: 'ബ്ലോഗ്',
        toc: 'ഈ ഗൈഡിൽ',
        faqH: 'പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ',
        ctaText: 'നിങ്ങളുടെ ലേബലുകൾ ക്രോപ്പ് ചെയ്യാൻ തയ്യാറാണോ?',
        ctaBtn: 'Label Cropper തുറക്കുക',
        relatedH: 'മറ്റ് മാർക്കറ്റ്പ്ലേസ് ഗൈഡുകൾ',
        readIn: 'ഈ ഗൈഡ് മറ്റൊരു ഭാഷയിൽ വായിക്കുക',
        minRead: 'മിനിറ്റ് വായന',
        published: 'പ്രസിദ്ധീകരിച്ചത്',
        hubH: 'ഷിപ്പിംഗ് ലേബൽ ക്രോപ്പർ ഗൈഡുകൾ (മലയാളം)',
        hubIntro: 'Meesho, Flipkart വിൽപ്പനക്കാർക്കായി മലയാളത്തിലുള്ള ഷിപ്പിംഗ് ലേബൽ ക്രോപ്പ് ഗൈഡുകൾ.'
    },
    t: (P, auto)=>{
        const mode = auto ? `${P} ലേബൽ ഉള്ള സ്ഥലം ടൂൾ ഓരോ പേജിലും സ്വയം തിരിച്ചറിയും. ഏതെങ്കിലും പേജ് കണ്ടെത്താനായില്ലെങ്കിൽ Advanced crop settings-ൽ ക്രോപ്പ് ഏരിയ മാറ്റി പ്രിവ്യൂ ഉറപ്പായും പരിശോധിക്കുക.` : `നിലവിൽ ഓട്ടോ-ഡിറ്റക്ട് Flipkart, Meesho എന്നിവയ്ക്ക് മാത്രമാണ്. ${P}-ന് Advanced crop settings-ൽ Left, Top, Width, Height (പേജിന്റെ ശതമാനത്തിൽ) സ്വയം സജ്ജമാക്കി, ക്രോപ്പ് ചെയ്ത് പ്രിവ്യൂവിൽ പരിശോധിക്കുക. അതേ ഏരിയ ഓരോ പേജിലും ബാധകമാകും.`;
        return {
            title: `${P} ലേബൽ ക്രോപ്പർ എങ്ങനെ ഉപയോഗിക്കാം | സൗജന്യ ${P} ഷിപ്പിംഗ് ലേബൽ ക്രോപ്പ് ടൂൾ`,
            desc: `സൗജന്യ ${P} ഷിപ്പിംഗ് ലേബൽ ക്രോപ്പർ. ${P} ലേബൽ PDF ക്രോപ്പ് ചെയ്ത് 4x6 തെർമൽ പ്രിന്ററിനായി തയ്യാറാക്കുക. സൈൻ-അപ്പ് വേണ്ട, ഫയൽ ബ്രൗസറിൽ തന്നെ നിൽക്കും.`,
            h1: `${P} ലേബൽ ക്രോപ്പർ എങ്ങനെ ഉപയോഗിക്കാം (സൗജന്യ ഓൺലൈൻ ടൂൾ)`,
            intro: `${P} ഷിപ്പിംഗ് ലേബൽ PDF-ൽ ലേബലിനൊപ്പം ധാരാളം ഒഴിഞ്ഞ സ്ഥലവും ഇൻവോയ്സും ഉണ്ടാകും. ഈ സൗജന്യ ടൂൾ ഉപയോഗിച്ച് ലേബൽ ഭാഗം മാത്രം ക്രോപ്പ് ചെയ്ത് 4x6 തെർമൽ പ്രിന്ററിൽ പ്രിന്റ് ചെയ്യാം.`,
            stepsH: `${P} ലേബൽ ക്രോപ്പ് ചെയ്യുന്ന രീതി`,
            steps: [
                `മുകളിലെ ടൂളിൽ ${P} തിരഞ്ഞെടുക്കുക.`,
                `നിങ്ങളുടെ സെല്ലർ പാനലിൽ നിന്ന് ഡൗൺലോഡ് ചെയ്ത ${P} ലേബൽ PDF അപ്‌ലോഡ് ചെയ്യുക. ഒരേ മാർക്കറ്റ്പ്ലേസിലെ ഒന്നിലധികം PDF-കളും ചേർക്കാം.`,
                '"Crop Labels" അമർത്തി പ്രിവ്യൂവിൽ എല്ലാ പേജുകളും പരിശോധിക്കുക.',
                'എല്ലാം ശരിയാണെങ്കിൽ ക്രോപ്പ് ചെയ്ത PDF ഡൗൺലോഡ് ചെയ്ത് പ്രിന്റ് ചെയ്യുക.'
            ],
            checkH: 'പ്രിന്റ് ചെയ്യുന്നതിന് മുമ്പ് പരിശോധിക്കുക',
            check: 'ഓരോ പേജിലും ബാർകോഡും വിലാസവും പൂർണ്ണമായി കാണണം. ആദ്യം ഒരു ലേബൽ പ്രിന്റ് ചെയ്ത് ബാർകോഡ് സ്കാൻ ചെയ്തു നോക്കുക, പിന്നെ ബാക്കി പ്രിന്റ് ചെയ്യുക.',
            modeH: 'ഓട്ടോ-ഡിറ്റക്ട് അല്ലെങ്കിൽ മാനുവൽ ക്രോപ്പ്',
            mode,
            faq: [
                [
                    `${P} ലേബൽ ക്രോപ്പർ എങ്ങനെ ഉപയോഗിക്കാം?`,
                    `ടൂളിൽ ${P} തിരഞ്ഞെടുത്ത് ലേബൽ PDF അപ്‌ലോഡ് ചെയ്യുക, "Crop Labels" അമർത്തുക, പ്രിവ്യൂ നോക്കി ക്രോപ്പ് ചെയ്ത PDF ഡൗൺലോഡ് ചെയ്യുക.`
                ],
                [
                    `${P} ലേബൽ ക്രോപ്പർ സൗജന്യമാണോ?`,
                    'അതെ, ഇത് പൂർണ്ണമായും സൗജന്യമാണ്. സൈൻ-അപ്പ് ആവശ്യമില്ല, വാട്ടർമാർക്കും ഇല്ല.'
                ],
                [
                    `${P} ലേബൽ സ്വയം ക്രോപ്പ് ആകുമോ?`,
                    mode
                ],
                [
                    'പല PDF-കളും ഒരുമിച്ച് ക്രോപ്പ് ചെയ്ത് SKU അനുസരിച്ച് ക്രമീകരിക്കാമോ?',
                    'അതെ. ഒരേ മാർക്കറ്റ്പ്ലേസിലെ PDF-കൾ ചേർത്ത് "Group labels by SKU" തിരഞ്ഞെടുത്ത് SKU picklist പകർത്താം. ഇതിന് PDF-ൽ SKU ടെക്സ്റ്റ് വായിക്കാൻ കഴിയുന്നതായിരിക്കണം.'
                ],
                [
                    'എന്റെ PDF ഏതെങ്കിലും സെർവറിലേക്ക് അപ്‌ലോഡ് ആകുമോ?',
                    'ഇല്ല. PDF നിങ്ങളുടെ ബ്രൗസറിൽ തന്നെ വായിച്ച് ക്രോപ്പ് ചെയ്യുന്നു, ഒരു സെർവറിലേക്കും അയയ്ക്കില്ല.'
                ]
            ]
        };
    }
};
const pa = {
    code: 'pa',
    hreflang: 'pa',
    locale: 'pa_IN',
    dir: 'ltr',
    native: 'ਪੰਜਾਬੀ',
    suffix: '',
    ui: {
        home: 'ਹੋਮ',
        blog: 'ਬਲੌਗ',
        toc: 'ਇਸ ਗਾਈਡ ਵਿੱਚ',
        faqH: 'ਅਕਸਰ ਪੁੱਛੇ ਜਾਣ ਵਾਲੇ ਸਵਾਲ',
        ctaText: 'ਆਪਣੇ ਲੇਬਲ ਕ੍ਰੌਪ ਕਰਨ ਲਈ ਤਿਆਰ ਹੋ?',
        ctaBtn: 'Label Cropper ਖੋਲ੍ਹੋ',
        relatedH: 'ਹੋਰ ਮਾਰਕੀਟਪਲੇਸ ਦੀਆਂ ਗਾਈਡਾਂ',
        readIn: 'ਇਹ ਗਾਈਡ ਹੋਰ ਭਾਸ਼ਾ ਵਿੱਚ ਪੜ੍ਹੋ',
        minRead: 'ਮਿੰਟ ਪੜ੍ਹਨ ਦਾ ਸਮਾਂ',
        published: 'ਪ੍ਰਕਾਸ਼ਿਤ',
        hubH: 'ਸ਼ਿਪਿੰਗ ਲੇਬਲ ਕ੍ਰੌਪਰ ਗਾਈਡਾਂ (ਪੰਜਾਬੀ)',
        hubIntro: 'Meesho ਅਤੇ Flipkart ਵੇਚਣ ਵਾਲਿਆਂ ਲਈ ਪੰਜਾਬੀ ਵਿੱਚ ਸ਼ਿਪਿੰਗ ਲੇਬਲ ਕ੍ਰੌਪ ਗਾਈਡਾਂ।'
    },
    t: (P, auto)=>{
        const mode = auto ? `${P} ਲੇਬਲ ਦੀ ਥਾਂ ਟੂਲ ਹਰ ਪੰਨੇ 'ਤੇ ਆਪਣੇ-ਆਪ ਲੱਭ ਲੈਂਦਾ ਹੈ। ਜੇ ਕੋਈ ਪੰਨਾ ਨਾ ਮਿਲੇ ਤਾਂ Advanced crop settings ਵਿੱਚ ਕ੍ਰੌਪ ਏਰੀਆ ਬਦਲੋ ਅਤੇ ਪ੍ਰੀਵਿਊ ਜ਼ਰੂਰ ਜਾਂਚੋ।` : `ਫ਼ਿਲਹਾਲ ਆਟੋ-ਡਿਟੈਕਟ ਸਿਰਫ਼ Flipkart ਅਤੇ Meesho ਲਈ ਹੈ। ${P} ਲਈ Advanced crop settings ਵਿੱਚ Left, Top, Width, Height (ਪੰਨੇ ਦੇ ਪ੍ਰਤੀਸ਼ਤ ਵਿੱਚ) ਆਪ ਸੈੱਟ ਕਰੋ, ਕ੍ਰੌਪ ਕਰੋ ਅਤੇ ਪ੍ਰੀਵਿਊ ਵਿੱਚ ਜਾਂਚੋ। ਉਹੀ ਏਰੀਆ ਹਰ ਪੰਨੇ 'ਤੇ ਲੱਗਦਾ ਹੈ।`;
        return {
            title: `${P} ਲੇਬਲ ਕ੍ਰੌਪਰ ਕਿਵੇਂ ਵਰਤੀਏ | ਮੁਫ਼ਤ ${P} ਸ਼ਿਪਿੰਗ ਲੇਬਲ ਕ੍ਰੌਪ ਟੂਲ`,
            desc: `ਮੁਫ਼ਤ ${P} ਸ਼ਿਪਿੰਗ ਲੇਬਲ ਕ੍ਰੌਪਰ। ${P} ਲੇਬਲ PDF ਕ੍ਰੌਪ ਕਰਕੇ 4x6 ਥਰਮਲ ਪ੍ਰਿੰਟਰ ਲਈ ਤਿਆਰ ਕਰੋ। ਸਾਈਨ-ਅੱਪ ਦੀ ਲੋੜ ਨਹੀਂ, ਫ਼ਾਈਲ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਹੀ ਰਹਿੰਦੀ ਹੈ।`,
            h1: `${P} ਲੇਬਲ ਕ੍ਰੌਪਰ ਕਿਵੇਂ ਵਰਤੀਏ (ਮੁਫ਼ਤ ਆਨਲਾਈਨ ਟੂਲ)`,
            intro: `${P} ਦੀ ਸ਼ਿਪਿੰਗ ਲੇਬਲ PDF ਵਿੱਚ ਲੇਬਲ ਦੇ ਨਾਲ ਬਹੁਤ ਖਾਲੀ ਥਾਂ ਜਾਂ ਇਨਵੌਇਸ ਵੀ ਹੁੰਦਾ ਹੈ। ਇਸ ਮੁਫ਼ਤ ਟੂਲ ਨਾਲ ਤੁਸੀਂ ਸਿਰਫ਼ ਲੇਬਲ ਵਾਲਾ ਹਿੱਸਾ ਕ੍ਰੌਪ ਕਰਕੇ 4x6 ਥਰਮਲ ਪ੍ਰਿੰਟਰ 'ਤੇ ਪ੍ਰਿੰਟ ਕਰ ਸਕਦੇ ਹੋ।`,
            stepsH: `${P} ਲੇਬਲ ਕ੍ਰੌਪ ਕਰਨ ਦਾ ਤਰੀਕਾ`,
            steps: [
                `ਉੱਪਰ ਟੂਲ ਵਿੱਚ ${P} ਚੁਣੋ।`,
                `ਆਪਣੇ ਸੇਲਰ ਪੈਨਲ ਤੋਂ ਡਾਊਨਲੋਡ ਕੀਤੀ ${P} ਲੇਬਲ PDF ਅੱਪਲੋਡ ਕਰੋ। ਇੱਕੋ ਮਾਰਕੀਟਪਲੇਸ ਦੀਆਂ ਇੱਕ ਤੋਂ ਵੱਧ PDF ਵੀ ਜੋੜ ਸਕਦੇ ਹੋ।`,
                '"Crop Labels" ਦਬਾਓ ਅਤੇ ਪ੍ਰੀਵਿਊ ਵਿੱਚ ਸਾਰੇ ਪੰਨੇ ਦੇਖੋ।',
                'ਸਭ ਠੀਕ ਹੋਵੇ ਤਾਂ ਕ੍ਰੌਪ ਕੀਤੀ PDF ਡਾਊਨਲੋਡ ਕਰਕੇ ਪ੍ਰਿੰਟ ਕਰੋ।'
            ],
            checkH: 'ਪ੍ਰਿੰਟ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਜਾਂਚ ਕਰੋ',
            check: `ਹਰ ਪੰਨੇ 'ਤੇ ਬਾਰਕੋਡ ਅਤੇ ਪਤਾ ਪੂਰਾ ਦਿਸਣਾ ਚਾਹੀਦਾ ਹੈ। ਪਹਿਲਾਂ ਇੱਕ ਲੇਬਲ ਪ੍ਰਿੰਟ ਕਰਕੇ ਬਾਰਕੋਡ ਸਕੈਨ ਕਰਕੇ ਦੇਖੋ, ਫਿਰ ਬਾਕੀ ਪ੍ਰਿੰਟ ਕਰੋ।`,
            modeH: 'ਆਟੋ-ਡਿਟੈਕਟ ਜਾਂ ਮੈਨੂਅਲ ਕ੍ਰੌਪ',
            mode,
            faq: [
                [
                    `${P} ਲੇਬਲ ਕ੍ਰੌਪਰ ਕਿਵੇਂ ਵਰਤੀਏ?`,
                    `ਟੂਲ ਵਿੱਚ ${P} ਚੁਣੋ, ਲੇਬਲ PDF ਅੱਪਲੋਡ ਕਰੋ, "Crop Labels" ਦਬਾਓ, ਪ੍ਰੀਵਿਊ ਦੇਖੋ ਅਤੇ ਕ੍ਰੌਪ ਕੀਤੀ PDF ਡਾਊਨਲੋਡ ਕਰੋ।`
                ],
                [
                    `ਕੀ ${P} ਲੇਬਲ ਕ੍ਰੌਪਰ ਮੁਫ਼ਤ ਹੈ?`,
                    'ਹਾਂ, ਇਹ ਪੂਰੀ ਤਰ੍ਹਾਂ ਮੁਫ਼ਤ ਹੈ। ਸਾਈਨ-ਅੱਪ ਦੀ ਲੋੜ ਨਹੀਂ ਅਤੇ ਕੋਈ ਵਾਟਰਮਾਰਕ ਨਹੀਂ।'
                ],
                [
                    `ਕੀ ${P} ਦਾ ਲੇਬਲ ਆਪਣੇ-ਆਪ ਕ੍ਰੌਪ ਹੁੰਦਾ ਹੈ?`,
                    mode
                ],
                [
                    'ਕੀ ਕਈ PDF ਇਕੱਠੀਆਂ ਕ੍ਰੌਪ ਕਰਕੇ SKU ਅਨੁਸਾਰ ਛਾਂਟ ਸਕਦੇ ਹਾਂ?',
                    'ਹਾਂ। ਇੱਕੋ ਮਾਰਕੀਟਪਲੇਸ ਦੀਆਂ ਕਈ PDF ਜੋੜੋ, "Group labels by SKU" ਚੁਣੋ ਅਤੇ SKU picklist ਕਾਪੀ ਕਰੋ। ਇਸ ਲਈ PDF ਵਿੱਚ SKU ਟੈਕਸਟ ਪੜ੍ਹਨ ਯੋਗ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।'
                ],
                [
                    `ਕੀ ਮੇਰੀ PDF ਕਿਸੇ ਸਰਵਰ 'ਤੇ ਅੱਪਲੋਡ ਹੁੰਦੀ ਹੈ?`,
                    `ਨਹੀਂ। PDF ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਹੀ ਪੜ੍ਹੀ ਅਤੇ ਕ੍ਰੌਪ ਕੀਤੀ ਜਾਂਦੀ ਹੈ, ਕਿਸੇ ਸਰਵਰ 'ਤੇ ਨਹੀਂ ਭੇਜੀ ਜਾਂਦੀ।`
                ]
            ]
        };
    }
};
const or = {
    code: 'or',
    hreflang: 'or',
    locale: 'or_IN',
    dir: 'ltr',
    native: 'ଓଡ଼ିଆ',
    suffix: '',
    ui: {
        home: 'ହୋମ',
        blog: 'ବ୍ଲଗ୍',
        toc: 'ଏହି ଗାଇଡ୍‌ରେ',
        faqH: 'ପ୍ରାୟତଃ ପଚରାଯାଉଥିବା ପ୍ରଶ୍ନ',
        ctaText: 'ଆପଣଙ୍କ ଲେବଲ୍ କ୍ରପ୍ କରିବାକୁ ପ୍ରସ୍ତୁତ କି?',
        ctaBtn: 'Label Cropper ଖୋଲନ୍ତୁ',
        relatedH: 'ଅନ୍ୟ ମାର୍କେଟପ୍ଲେସ୍ ଗାଇଡ୍',
        readIn: 'ଏହି ଗାଇଡ୍ ଅନ୍ୟ ଭାଷାରେ ପଢ଼ନ୍ତୁ',
        minRead: 'ମିନିଟ୍ ପଢ଼ିବା ସମୟ',
        published: 'ପ୍ରକାଶିତ',
        hubH: 'ସିପିଂ ଲେବଲ୍ କ୍ରପର୍ ଗାଇଡ୍ (ଓଡ଼ିଆ)',
        hubIntro: 'Meesho ଓ Flipkart ବିକ୍ରେତାଙ୍କ ପାଇଁ ଓଡ଼ିଆରେ ସିପିଂ ଲେବଲ୍ କ୍ରପ୍ ଗାଇଡ୍।'
    },
    t: (P, auto)=>{
        const mode = auto ? `${P} ଲେବଲ୍ ଥିବା ସ୍ଥାନ ଟୁଲ୍ ପ୍ରତି ପୃଷ୍ଠାରେ ନିଜେ ଚିହ୍ନଟ କରେ। କୌଣସି ପୃଷ୍ଠା ନମିଳିଲେ Advanced crop settings ରେ କ୍ରପ୍ ଏରିଆ ବଦଳାନ୍ତୁ ଏବଂ ପ୍ରିଭ୍ୟୁ ନିଶ୍ଚୟ ଯାଞ୍ଚ କରନ୍ତୁ।` : `ବର୍ତ୍ତମାନ ଅଟୋ-ଡିଟେକ୍ଟ କେବଳ Flipkart ଓ Meesho ପାଇଁ ଅଛି। ${P} ପାଇଁ Advanced crop settings ରେ Left, Top, Width, Height (ପୃଷ୍ଠାର ଶତକଡ଼ାରେ) ନିଜେ ସେଟ୍ କରନ୍ତୁ, କ୍ରପ୍ କରନ୍ତୁ ଏବଂ ପ୍ରିଭ୍ୟୁରେ ଯାଞ୍ଚ କରନ୍ତୁ। ସେହି ଏରିଆ ପ୍ରତି ପୃଷ୍ଠାରେ ଲାଗୁ ହୁଏ।`;
        return {
            title: `${P} ଲେବଲ୍ କ୍ରପର୍ କିପରି ବ୍ୟବହାର କରିବେ | ମାଗଣା ${P} ସିପିଂ ଲେବଲ୍ କ୍ରପ୍ ଟୁଲ୍`,
            desc: `ମାଗଣା ${P} ସିପିଂ ଲେବଲ୍ କ୍ରପର୍। ${P} ଲେବଲ୍ PDF କ୍ରପ୍ କରି 4x6 ଥର୍ମାଲ୍ ପ୍ରିଣ୍ଟର ପାଇଁ ପ୍ରସ୍ତୁତ କରନ୍ତୁ। ସାଇନ୍-ଅପ୍ ଦରକାର ନାହିଁ, ଫାଇଲ୍ ବ୍ରାଉଜରରେ ହିଁ ରହେ।`,
            h1: `${P} ଲେବଲ୍ କ୍ରପର୍ କିପରି ବ୍ୟବହାର କରିବେ (ମାଗଣା ଅନଲାଇନ୍ ଟୁଲ୍)`,
            intro: `${P} ର ସିପିଂ ଲେବଲ୍ PDF ରେ ଲେବଲ୍ ସହିତ ଅନେକ ଖାଲି ଜାଗା କିମ୍ବା ଇନଭଏସ୍ ମଧ୍ୟ ଥାଏ। ଏହି ମାଗଣା ଟୁଲ୍ ଦ୍ୱାରା କେବଳ ଲେବଲ୍ ଅଂଶ କ୍ରପ୍ କରି 4x6 ଥର୍ମାଲ୍ ପ୍ରିଣ୍ଟରରେ ପ୍ରିଣ୍ଟ କରିପାରିବେ।`,
            stepsH: `${P} ଲେବଲ୍ କ୍ରପ୍ କରିବାର ପଦ୍ଧତି`,
            steps: [
                `ଉପରର ଟୁଲ୍‌ରେ ${P} ବାଛନ୍ତୁ।`,
                `ଆପଣଙ୍କ ସେଲର୍ ପ୍ୟାନେଲରୁ ଡାଉନଲୋଡ୍ ହୋଇଥିବା ${P} ଲେବଲ୍ PDF ଅପଲୋଡ୍ କରନ୍ତୁ। ଗୋଟିଏ ମାର୍କେଟପ୍ଲେସ୍‌ର ଏକାଧିକ PDF ମଧ୍ୟ ଯୋଡ଼ିପାରିବେ।`,
                '"Crop Labels" ଦାବନ୍ତୁ ଏବଂ ପ୍ରିଭ୍ୟୁରେ ସମସ୍ତ ପୃଷ୍ଠା ଦେଖନ୍ତୁ।',
                'ସବୁ ଠିକ୍ ଥିଲେ କ୍ରପ୍ ହୋଇଥିବା PDF ଡାଉନଲୋଡ୍ କରି ପ୍ରିଣ୍ଟ କରନ୍ତୁ।'
            ],
            checkH: 'ପ୍ରିଣ୍ଟ କରିବା ପୂର୍ବରୁ ଯାଞ୍ଚ କରନ୍ତୁ',
            check: `ପ୍ରତ୍ୟେକ ପୃଷ୍ଠାରେ ବାରକୋଡ୍ ଓ ଠିକଣା ସମ୍ପୂର୍ଣ୍ଣ ଦେଖାଯିବା ଉଚିତ। ପ୍ରଥମେ ଗୋଟିଏ ଲେବଲ୍ ପ୍ରିଣ୍ଟ କରି ବାରକୋଡ୍ ସ୍କାନ୍ କରି ଦେଖନ୍ତୁ, ତା'ପରେ ବାକିଗୁଡ଼ିକ ପ୍ରିଣ୍ଟ କରନ୍ତୁ।`,
            modeH: 'ଅଟୋ-ଡିଟେକ୍ଟ କିମ୍ବା ମାନୁଆଲ୍ କ୍ରପ୍',
            mode,
            faq: [
                [
                    `${P} ଲେବଲ୍ କ୍ରପର୍ କିପରି ବ୍ୟବହାର କରିବେ?`,
                    `ଟୁଲ୍‌ରେ ${P} ବାଛନ୍ତୁ, ଲେବଲ୍ PDF ଅପଲୋଡ୍ କରନ୍ତୁ, "Crop Labels" ଦାବନ୍ତୁ, ପ୍ରିଭ୍ୟୁ ଦେଖି କ୍ରପ୍ ହୋଇଥିବା PDF ଡାଉନଲୋଡ୍ କରନ୍ତୁ।`
                ],
                [
                    `${P} ଲେବଲ୍ କ୍ରପର୍ ମାଗଣା କି?`,
                    'ହଁ, ଏହା ସମ୍ପୂର୍ଣ୍ଣ ମାଗଣା। ସାଇନ୍-ଅପ୍ ଦରକାର ନାହିଁ ଓ ୱାଟରମାର୍କ ନାହିଁ।'
                ],
                [
                    `${P} ଲେବଲ୍ ନିଜେ କ୍ରପ୍ ହୁଏ କି?`,
                    mode
                ],
                [
                    'ଅନେକ PDF ଏକାସାଙ୍ଗରେ କ୍ରପ୍ କରି SKU ଅନୁସାରେ ସଜାଇ ହେବ କି?',
                    'ହଁ। ଗୋଟିଏ ମାର୍କେଟପ୍ଲେସ୍‌ର ଅନେକ PDF ଯୋଡ଼ନ୍ତୁ, "Group labels by SKU" ବାଛନ୍ତୁ ଏବଂ SKU picklist କପି କରନ୍ତୁ। ଏଥିପାଇଁ PDF ରେ SKU ଲେଖା ପଢ଼ିହେବା ଭଳି ଥିବା ଆବଶ୍ୟକ।'
                ],
                [
                    'ମୋ PDF କୌଣସି ସର୍ଭରକୁ ଅପଲୋଡ୍ ହୁଏ କି?',
                    'ନା। PDF ଆପଣଙ୍କ ବ୍ରାଉଜରରେ ହିଁ ପଢ଼ି କ୍ରପ୍ ହୁଏ, କୌଣସି ସର୍ଭରକୁ ପଠାଯାଏ ନାହିଁ।'
                ]
            ]
        };
    }
};
}),
"[project]/src/langs/set4.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "as",
    ()=>as,
    "ur",
    ()=>ur
]);
const as = {
    code: 'as',
    hreflang: 'as',
    locale: 'as_IN',
    dir: 'ltr',
    native: 'অসমীয়া',
    suffix: '',
    ui: {
        home: 'হোম',
        blog: 'ব্লগ',
        toc: 'এই গাইডত',
        faqH: 'সঘনাই সোধা প্ৰশ্ন',
        ctaText: 'আপোনাৰ লেবেল ক্ৰপ কৰিবলৈ সাজুনে?',
        ctaBtn: 'Label Cropper খোলক',
        relatedH: 'অন্য মাৰ্কেটপ্লেচৰ গাইড',
        readIn: 'এই গাইড আন ভাষাত পঢ়ক',
        minRead: 'মিনিটৰ পঢ়া',
        published: 'প্ৰকাশিত',
        hubH: 'শ্বিপিং লেবেল ক্ৰপাৰ গাইড (অসমীয়া)',
        hubIntro: 'Meesho আৰু Flipkart বিক্ৰেতাৰ বাবে অসমীয়াত শ্বিপিং লেবেল ক্ৰপ গাইড।'
    },
    t: (P, auto)=>{
        const mode = auto ? `${P} লেবেল থকা ঠাই টুলে প্ৰতিটো পৃষ্ঠাত নিজে চিনাক্ত কৰে। কোনো পৃষ্ঠা নাপালে Advanced crop settings ত ক্ৰপ এৰিয়া সলনি কৰক আৰু প্ৰিভিউ নিশ্চয় পৰীক্ষা কৰক।` : `বৰ্তমান অটো-ডিটেক্ট কেৱল Flipkart আৰু Meesho ৰ বাবে আছে। ${P}ৰ বাবে Advanced crop settings ত Left, Top, Width, Height (পৃষ্ঠাৰ শতাংশত) নিজে ছেট কৰক, ক্ৰপ কৰক আৰু প্ৰিভিউত পৰীক্ষা কৰক। একেটা এৰিয়া প্ৰতিটো পৃষ্ঠাত প্ৰযোজ্য হয়।`;
        return {
            title: `${P} লেবেল ক্ৰপাৰ কেনেকৈ ব্যৱহাৰ কৰিব | বিনামূলীয়া ${P} শ্বিপিং লেবেল ক্ৰপ টুল`,
            desc: `বিনামূলীয়া ${P} শ্বিপিং লেবেল ক্ৰপাৰ। ${P} লেবেল PDF ক্ৰপ কৰি 4x6 থাৰ্মেল প্ৰিণ্টাৰৰ বাবে সাজু কৰক। ছাইন-আপৰ প্ৰয়োজন নাই, ফাইল ব্ৰাউজাৰতে থাকে।`,
            h1: `${P} লেবেল ক্ৰপাৰ কেনেকৈ ব্যৱহাৰ কৰিব (বিনামূলীয়া অনলাইন টুল)`,
            intro: `${P}ৰ শ্বিপিং লেবেল PDF ত লেবেলৰ লগতে বহুত খালী ঠাই বা ইনভইচো থাকে। এই বিনামূলীয়া টুলৰ জৰিয়তে কেৱল লেবেলৰ অংশটো ক্ৰপ কৰি 4x6 থাৰ্মেল প্ৰিণ্টাৰত প্ৰিণ্ট কৰিব পাৰে।`,
            stepsH: `${P} লেবেল ক্ৰপ কৰাৰ পদ্ধতি`,
            steps: [
                `ওপৰৰ টুলত ${P} বাছক।`,
                `আপোনাৰ চেলাৰ পেনেলৰ পৰা ডাউনলোড কৰা ${P} লেবেল PDF আপলোড কৰক। একেটা মাৰ্কেটপ্লেচৰ একাধিক PDF-ও যোগ কৰিব পাৰে।`,
                '"Crop Labels" টিপক আৰু প্ৰিভিউত সকলো পৃষ্ঠা চাওক।',
                'সকলো ঠিক থাকিলে ক্ৰপ কৰা PDF ডাউনলোড কৰি প্ৰিণ্ট কৰক।'
            ],
            checkH: 'প্ৰিণ্ট কৰাৰ আগতে পৰীক্ষা কৰক',
            check: 'প্ৰতিটো পৃষ্ঠাত বাৰকোড আৰু ঠিকনা সম্পূৰ্ণকৈ দেখা যাব লাগে। প্ৰথমে এখন লেবেল প্ৰিণ্ট কৰি বাৰকোড স্কেন কৰি চাওক, তাৰ পিছত বাকীবোৰ প্ৰিণ্ট কৰক।',
            modeH: 'অটো-ডিটেক্ট বা মেনুৱেল ক্ৰপ',
            mode,
            faq: [
                [
                    `${P} লেবেল ক্ৰপাৰ কেনেকৈ ব্যৱহাৰ কৰিব?`,
                    `টুলত ${P} বাছক, লেবেল PDF আপলোড কৰক, "Crop Labels" টিপক, প্ৰিভিউ চাই ক্ৰপ কৰা PDF ডাউনলোড কৰক।`
                ],
                [
                    `${P} লেবেল ক্ৰপাৰ বিনামূলীয়ানে?`,
                    'হয়, ই সম্পূৰ্ণ বিনামূলীয়া। ছাইন-আপৰ প্ৰয়োজন নাই আৰু ৱাটাৰমাৰ্ক নাই।'
                ],
                [
                    `${P}ৰ লেবেল নিজে নিজে ক্ৰপ হয়নে?`,
                    mode
                ],
                [
                    'বহুতো PDF একেলগে ক্ৰপ কৰি SKU অনুসৰি সজাব পাৰিনে?',
                    "পাৰি। একেটা মাৰ্কেটপ্লেচৰ বহুতো PDF যোগ কৰক, \"Group labels by SKU\" বাছক আৰু SKU picklist কপি কৰক। ইয়াৰ বাবে PDF ত SKU লিখনী পঢ়িব পৰা হ'ব লাগিব।"
                ],
                [
                    'মোৰ PDF কোনো ছাৰ্ভাৰলৈ আপলোড হয়নে?',
                    'নহয়। PDF আপোনাৰ ব্ৰাউজাৰতে পঢ়ি ক্ৰপ কৰা হয়, কোনো ছাৰ্ভাৰলৈ পঠোৱা নহয়।'
                ]
            ]
        };
    }
};
const ur = {
    code: 'ur',
    hreflang: 'ur',
    locale: 'ur_IN',
    dir: 'rtl',
    native: 'اردو',
    suffix: '',
    ui: {
        home: 'ہوم',
        blog: 'بلاگ',
        toc: 'اس گائیڈ میں',
        faqH: 'اکثر پوچھے جانے والے سوالات',
        ctaText: 'اپنے لیبل کراپ کرنے کے لیے تیار ہیں؟',
        ctaBtn: 'Label Cropper کھولیں',
        relatedH: 'دیگر مارکیٹ پلیس کی گائیڈز',
        readIn: 'یہ گائیڈ دوسری زبان میں پڑھیں',
        minRead: 'منٹ کا مطالعہ',
        published: 'شائع شدہ',
        hubH: 'شپنگ لیبل کراپر گائیڈز (اردو)',
        hubIntro: 'Meesho اور Flipkart سیلرز کے لیے اردو میں شپنگ لیبل کراپ گائیڈز۔'
    },
    t: (P, auto)=>{
        const mode = auto ? `${P} لیبل کی جگہ ٹول ہر صفحے پر خود پہچان لیتا ہے۔ اگر کوئی صفحہ نہ ملے تو Advanced crop settings میں کراپ ایریا تبدیل کریں اور پری ویو ضرور جانچیں۔` : `فی الحال آٹو ڈیٹیکٹ صرف Flipkart اور Meesho کے لیے ہے۔ ${P} کے لیے Advanced crop settings میں Left, Top, Width, Height (صفحے کے فیصد میں) خود سیٹ کریں، کراپ کریں اور پری ویو میں جانچیں۔ وہی ایریا ہر صفحے پر لگتا ہے۔`;
        return {
            title: `${P} لیبل کراپر کیسے استعمال کریں | مفت ${P} شپنگ لیبل کراپ ٹول`,
            desc: `مفت ${P} شپنگ لیبل کراپر۔ ${P} لیبل PDF کراپ کر کے 4x6 تھرمل پرنٹر کے لیے تیار کریں۔ سائن اپ کی ضرورت نہیں، فائل براؤزر ہی میں رہتی ہے۔`,
            h1: `${P} لیبل کراپر کیسے استعمال کریں (مفت آن لائن ٹول)`,
            intro: `${P} کی شپنگ لیبل PDF میں لیبل کے ساتھ کافی خالی جگہ یا انوائس بھی ہوتی ہے۔ اس مفت ٹول سے آپ صرف لیبل والا حصہ کراپ کر کے 4x6 تھرمل پرنٹر پر پرنٹ کر سکتے ہیں۔`,
            stepsH: `${P} لیبل کراپ کرنے کا طریقہ`,
            steps: [
                `اوپر ٹول میں ${P} منتخب کریں۔`,
                `اپنے سیلر پینل سے ڈاؤن لوڈ کی ہوئی ${P} لیبل PDF اپ لوڈ کریں۔ ایک ہی مارکیٹ پلیس کی ایک سے زیادہ PDF بھی شامل کر سکتے ہیں۔`,
                '"Crop Labels" دبائیں اور پری ویو میں تمام صفحات دیکھیں۔',
                'سب ٹھیک ہو تو کراپ کی ہوئی PDF ڈاؤن لوڈ کر کے پرنٹ کریں۔'
            ],
            checkH: 'پرنٹ سے پہلے جانچ کریں',
            check: 'ہر صفحے پر بارکوڈ اور پتہ پورا نظر آنا چاہیے۔ پہلے ایک لیبل پرنٹ کر کے بارکوڈ اسکین کر کے دیکھیں، پھر باقی پرنٹ کریں۔',
            modeH: 'آٹو ڈیٹیکٹ یا مینول کراپ',
            mode,
            faq: [
                [
                    `${P} لیبل کراپر کیسے استعمال کریں؟`,
                    `ٹول میں ${P} منتخب کریں، لیبل PDF اپ لوڈ کریں، "Crop Labels" دبائیں، پری ویو دیکھ کر کراپ کی ہوئی PDF ڈاؤن لوڈ کریں۔`
                ],
                [
                    `کیا ${P} لیبل کراپر مفت ہے؟`,
                    'جی ہاں، یہ مکمل مفت ہے۔ سائن اپ کی ضرورت نہیں اور کوئی واٹر مارک نہیں۔'
                ],
                [
                    `کیا ${P} کا لیبل خود بخود کراپ ہوتا ہے؟`,
                    mode
                ],
                [
                    'کیا کئی PDF ایک ساتھ کراپ کر کے SKU کے مطابق ترتیب دے سکتے ہیں؟',
                    'جی ہاں۔ ایک ہی مارکیٹ پلیس کی کئی PDF شامل کریں، "Group labels by SKU" منتخب کریں اور SKU picklist کاپی کریں۔ اس کے لیے PDF میں SKU کی تحریر پڑھنے کے قابل ہونی چاہیے۔'
                ],
                [
                    'کیا میری PDF کسی سرور پر اپ لوڈ ہوتی ہے؟',
                    'نہیں۔ PDF آپ کے براؤزر ہی میں پڑھی اور کراپ کی جاتی ہے، کسی سرور کو نہیں بھیجی جاتی۔'
                ]
            ]
        };
    }
};
}),
"[project]/src/platforms.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Marketplaces the site targets. `auto` = the tool can detect the label box from the PDF text.
// To add a marketplace: add an entry here, append its id to PLATFORM_ORDER, and add a crop preset in presets.js.
// Entries with `auto: false` use the manual crop area (full page by default) until a layout is measured.
__turbopack_context__.s([
    "PLATFORMS",
    ()=>PLATFORMS,
    "PLATFORM_ORDER",
    ()=>PLATFORM_ORDER,
    "platformNames",
    ()=>platformNames
]);
const PLATFORMS = {
    meesho: {
        name: 'Meesho',
        auto: true,
        path: '/meesho-label-cropper',
        title: 'Meesho Label Cropper Online Free | Crop Shipping Label PDF',
        description: 'Free Meesho shipping label cropper. Crop Meesho seller label PDFs for 4x6 thermal printing, sort by SKU and copy a picklist. No signup, runs in your browser.',
        h1: 'Meesho Label Cropper for Shipping Label PDFs',
        intro: 'Crop a supported Meesho shipping label PDF, check the result in the built-in preview, and download the cropped pages. Processing stays in your browser.'
    },
    flipkart: {
        name: 'Flipkart',
        auto: true,
        path: '/flipkart-label-cropper',
        title: 'Flipkart Label Cropper Online Free | Crop & Sort Label Tool',
        description: 'Free Flipkart shipping label cropper and sort tool. Crop Flipkart order PDFs into thermal-ready labels, group by SKU and copy a picklist. Private, no signup.',
        h1: 'Flipkart Label Cropper for Shipping Label PDFs',
        intro: 'Use the Flipkart label cropper to trim supported shipping label pages, review the cropped PDF, and download it for printing. Your files are processed on your device.'
    }
};
const PLATFORM_ORDER = [
    'meesho',
    'flipkart'
];
const platformNames = ()=>PLATFORM_ORDER.map((p)=>PLATFORMS[p].name);
}),
"[project]/src/seoPages.js [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SEO_PAGES",
    ()=>SEO_PAGES,
    "getSeoPage",
    ()=>getSeoPage,
    "normalizePath",
    ()=>normalizePath
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$blogPosts$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/blogPosts.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/site.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/platforms.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$faqData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/faqData.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/langs/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guides$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/guides.js [app-rsc] (ecmascript)");
;
;
;
;
;
;
const SEO_PAGES = {
    '/': {
        type: 'home',
        platform: 'flipkart',
        title: 'Free Shipping Label Cropper for Meesho & Flipkart',
        description: 'Free online shipping label cropper for Meesho & Flipkart sellers. Crop PDF labels for 4x6 thermal printing in your browser. No signup, no upload.',
        ogTitle: 'LabelCrop – Free Meesho & Flipkart Label Cropper',
        ogDescription: 'Free online Meesho and Flipkart shipping label cropper. Crop shipping label PDFs into 4x6 thermal printer format.',
        canonical: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORIGIN"]}/`,
        h1: 'Free Shipping Label Cropper for Meesho & Flipkart',
        intro: 'Crop shipping label PDFs online, preview the result, and download a print-ready PDF. Meesho and Flipkart labels are detected automatically, with an adjustable crop area when you need it. Your files are processed on your device and never uploaded.',
        faq: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$faqData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["HOME_FAQ"]
    },
    '/how-to-crop-shipping-labels': {
        type: 'tutorial',
        platform: 'flipkart',
        title: 'How to Crop a Shipping Label PDF Online | Label Cropper',
        description: 'A practical guide to cropping Meesho or Flipkart shipping label PDFs, checking the crop, and printing the result on a 4x6 thermal printer.',
        canonical: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORIGIN"]}/how-to-crop-shipping-labels`,
        h1: 'How to Crop a Shipping Label PDF Online',
        intro: 'Prepare a label PDF from your seller panel, review each crop, and print the result with this step-by-step guide.'
    }
};
SEO_PAGES['/privacy'] = {
    type: 'privacy',
    platform: 'flipkart',
    title: 'Privacy Policy | Croplabelfree',
    description: 'Read the Croplabelfree Privacy Policy to understand how we handle PDF processing, analytics, cookies, and user privacy.',
    canonical: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORIGIN"]}/privacy`,
    h1: 'Privacy Policy'
};
SEO_PAGES['/terms'] = {
    type: 'terms',
    platform: 'flipkart',
    title: 'Terms & Conditions | Croplabelfree',
    description: 'Review the Terms and Conditions for using Croplabelfree, a free online PDF shipping label cropping tool.',
    canonical: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORIGIN"]}/terms`,
    h1: 'Terms & Conditions'
};
for (const pid of __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PLATFORM_ORDER"]){
    const p = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PLATFORMS"][pid];
    SEO_PAGES[p.path] = {
        type: pid,
        platform: pid,
        title: p.title,
        description: p.description,
        canonical: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORIGIN"]}${p.path}`,
        h1: p.h1,
        intro: p.intro,
        faq: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$faqData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["marketFaq"])(pid)
    };
}
SEO_PAGES['/blog'] = {
    type: 'blog',
    platform: 'flipkart',
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$blogPosts$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BLOG_INDEX"],
    canonical: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORIGIN"]}/blog`,
    h1: 'Shipping Label Guides',
    intro: 'Guides for Meesho and Flipkart sellers on cropping, printing and protecting shipping label PDFs, in English, Hinglish and 12 Indian languages.'
};
const addPost = (post)=>{
    const lang = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LANG_BY_CODE"][post.lang];
    SEO_PAGES[post.path] = {
        type: 'article',
        platform: post.platform || 'flipkart',
        lang: lang.hreflang,
        langCode: lang.code,
        locale: lang.locale,
        dir: lang.dir,
        title: post.seoTitle || `${post.title} | Label Cropper`,
        description: post.description,
        canonical: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORIGIN"]}${post.path}`,
        h1: post.title,
        intro: post.description,
        post,
        faq: post.faq,
        alternates: post.platform ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guides$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["alternatesFor"])(post.platform, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORIGIN"]) : undefined
    };
};
__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$blogPosts$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ENGLISH_POSTS"].forEach(addPost);
__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$blogPosts$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LOCAL_POSTS"].forEach(addPost);
for (const lang of __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$langs$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["OTHER_LANGS"]){
    SEO_PAGES[(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guides$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hubPath"])(lang)] = {
        type: 'bloglang',
        platform: 'flipkart',
        lang: lang.hreflang,
        langCode: lang.code,
        locale: lang.locale,
        dir: lang.dir,
        title: `${lang.ui.hubH} | Label Cropper`,
        description: lang.ui.hubIntro,
        canonical: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORIGIN"]}${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$guides$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hubPath"])(lang)}`,
        h1: lang.ui.hubH,
        intro: lang.ui.hubIntro
    };
}
function normalizePath(pathname = '/') {
    const path = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '');
    return path || '/';
}
function getSeoPage(pathname) {
    return SEO_PAGES[normalizePath(pathname)] || SEO_PAGES['/'];
}
;
}),
"[project]/src/seoQuestions.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// The 20 researched search questions this content set targets. Wording is kept exactly as researched.
// `lang`: 'hinglish' questions are answered in Hinglish. Used by faqData.js and scripts/verify-seo.mjs.
__turbopack_context__.s([
    "Q",
    ()=>Q,
    "qa",
    ()=>qa
]);
const Q = {
    1: {
        q: 'How to crop Meesho shipping labels online?'
    },
    2: {
        q: 'Meesho ka label cropper kaise kare?',
        lang: 'hi-Latn'
    },
    3: {
        q: 'Free Meesho label cropper online kahan milega?',
        lang: 'hi-Latn'
    },
    4: {
        q: 'How to convert Meesho PDF labels into 4x6 format?'
    },
    5: {
        q: 'How to remove invoice from Meesho shipping label PDF?'
    },
    6: {
        q: 'Meesho label thermal printer par kaise print kare?',
        lang: 'hi-Latn'
    },
    7: {
        q: 'How to crop multiple Meesho shipping labels at once?'
    },
    8: {
        q: 'Meesho shipping label ka barcode blur kyu hota hai?',
        lang: 'hi-Latn'
    },
    9: {
        q: 'How to download Meesho shipping labels from Supplier Panel?'
    },
    10: {
        q: 'Meesho label crop karne ke baad PDF kaise print kare?',
        lang: 'hi-Latn'
    },
    11: {
        q: 'How to crop Flipkart shipping labels online?'
    },
    12: {
        q: 'Flipkart ka label cropper kaise kare?',
        lang: 'hi-Latn'
    },
    13: {
        q: 'Free Flipkart label crop and sort tool online?'
    },
    14: {
        q: 'How to convert Flipkart shipping label PDF into 4x6?'
    },
    15: {
        q: 'How to remove invoice from Flipkart shipping label?'
    },
    16: {
        q: 'How to print Flipkart labels on a thermal printer?'
    },
    17: {
        q: 'How to crop multiple Flipkart shipping labels together?'
    },
    18: {
        q: 'Flipkart shipping label barcode scan nahi ho raha kya kare?',
        lang: 'hi-Latn'
    },
    19: {
        q: 'What is the best 4x6 shipping label cropper for thermal printers?'
    },
    20: {
        q: 'How to crop shipping label PDF without losing barcode quality?'
    }
};
const qa = (n, a)=>({
        q: Q[n].q,
        a,
        lang: Q[n].lang,
        qid: n
    });
}),
"[project]/src/seoSchema.js [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createSeoSchema",
    ()=>createSeoSchema,
    "serializeSeoSchema",
    ()=>serializeSeoSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/site.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/platforms.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/text.js [app-rsc] (ecmascript)");
;
;
;
function createSeoSchema(page) {
    const applicationId = `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORIGIN"]}/#app`;
    const websiteId = `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORIGIN"]}/#website`;
    const inLanguage = page.lang || 'en';
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebSite',
                '@id': websiteId,
                url: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORIGIN"]}/`,
                name: 'Label Cropper',
                inLanguage: 'en'
            },
            {
                '@type': 'WebApplication',
                '@id': applicationId,
                url: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORIGIN"]}/`,
                name: 'Label Cropper',
                description: `Free browser-based tool for cropping shipping label PDFs for ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$platforms$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["platformNames"])().join(' and ')}. Meesho and Flipkart labels are detected automatically, with an adjustable crop area when needed. PDF files are processed locally in the browser.`,
                applicationCategory: 'BusinessApplication',
                operatingSystem: 'Any modern web browser',
                browserRequirements: 'Requires JavaScript and a modern web browser',
                isAccessibleForFree: true,
                inLanguage: 'en',
                featureList: [
                    'Crop Meesho and Flipkart shipping label PDFs with automatic label detection',
                    'Adjust the crop area manually when a page needs it',
                    'Process multiple PDFs of one selected marketplace',
                    'Preview and download cropped PDF pages',
                    'Optionally sort detected labels by SKU and copy a picklist',
                    'Processed in the browser, no upload'
                ]
            },
            {
                '@type': 'WebPage',
                '@id': `${page.canonical}#webpage`,
                url: page.canonical,
                name: page.title,
                description: page.description,
                inLanguage,
                isPartOf: {
                    '@id': websiteId
                },
                about: {
                    '@id': applicationId
                }
            },
            ...page.type === 'article' || page.type === 'blog' || page.type === 'bloglang' ? [
                {
                    '@type': 'BreadcrumbList',
                    itemListElement: [
                        {
                            '@type': 'ListItem',
                            position: 1,
                            name: 'Home',
                            item: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORIGIN"]}/`
                        },
                        {
                            '@type': 'ListItem',
                            position: 2,
                            name: 'Blog',
                            item: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORIGIN"]}/blog`
                        },
                        ...page.type === 'bloglang' ? [
                            {
                                '@type': 'ListItem',
                                position: 3,
                                name: page.h1,
                                item: page.canonical
                            }
                        ] : [],
                        ...page.type === 'article' ? [
                            {
                                '@type': 'ListItem',
                                position: 3,
                                name: page.post.title,
                                item: page.canonical
                            }
                        ] : []
                    ]
                }
            ] : [],
            ...page.type === 'article' ? [
                {
                    '@type': 'BlogPosting',
                    '@id': `${page.canonical}#article`,
                    headline: page.post.title,
                    description: page.post.description,
                    mainEntityOfPage: page.canonical,
                    datePublished: page.post.date,
                    dateModified: page.post.updated || page.post.date,
                    author: {
                        '@type': 'Organization',
                        name: 'Label Cropper',
                        url: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$site$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ORIGIN"]}/`
                    },
                    inLanguage,
                    publisher: {
                        '@id': websiteId
                    }
                }
            ] : [],
            ...page.faq && page.faq.length ? [
                {
                    '@type': 'FAQPage',
                    '@id': `${page.canonical}#faq`,
                    inLanguage,
                    mainEntity: page.faq.map(({ q, a })=>({
                            '@type': 'Question',
                            name: q,
                            acceptedAnswer: {
                                '@type': 'Answer',
                                text: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["stripLinks"])(a).replace(/\n\n/g, ' ')
                            }
                        }))
                }
            ] : []
        ]
    };
}
function serializeSeoSchema(page) {
    return JSON.stringify(createSeoSchema(page)).replaceAll('<', '\\u003c');
}
;
}),
"[project]/src/text.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Plain-JS helpers (no JSX) so Node-based content and SEO scripts can import them.
__turbopack_context__.s([
    "stripLinks",
    ()=>stripLinks
]);
const stripLinks = (text)=>String(text).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1krgageg8vb85._.js.map
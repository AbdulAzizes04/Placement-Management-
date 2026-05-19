(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/contexts/AuthContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthProvider",
    ()=>AuthProvider,
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/js-cookie/dist/js.cookie.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function AuthProvider({ children }) {
    _s();
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "AuthProvider.useState": ()=>{
            if ("TURBOPACK compile-time truthy", 1) {
                try {
                    const storedUser = localStorage.getItem("user");
                    if (storedUser) return JSON.parse(storedUser);
                } catch (error) {
                    console.error("Failed to parse user data", error);
                    localStorage.removeItem("user");
                }
            }
            return null;
        }
    }["AuthProvider.useState"]);
    const [token, setToken] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "AuthProvider.useState": ()=>{
            if ("TURBOPACK compile-time truthy", 1) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("token") || null;
            }
            //TURBOPACK unreachable
            ;
        }
    }["AuthProvider.useState"]);
    const [isLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const login = (newToken, newUser)=>{
        setToken(newToken);
        setUser(newUser);
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].set("token", newToken, {
            expires: 7
        });
        localStorage.setItem("user", JSON.stringify(newUser));
        // Security: Force Password Change if required
        if (newUser.mustChangePassword) {
            router.push("/change-password");
            return;
        }
        const dashboardRoutes = {
            STUDENT: "/student/dashboard",
            STAFF: "/staff/dashboard",
            TPO: "/admin/dashboard",
            ADMIN: "/admin/dashboard"
        };
        if (newUser.role === 'TPO') {
            router.push('/admin/dashboard');
        } else {
            router.push(dashboardRoutes[newUser.role] || "/");
        }
    };
    const logout = ()=>{
        setToken(null);
        setUser(null);
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].remove("token");
        localStorage.removeItem("user");
        router.push("/login");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthContext.Provider, {
        value: {
            user,
            token,
            login,
            logout,
            isLoading
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/contexts/AuthContext.tsx",
        lineNumber: 77,
        columnNumber: 9
    }, this);
}
_s(AuthProvider, "Mn0xr0HslWWj4y9vz0Q5tOn2T3I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = AuthProvider;
function useAuth() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
_s1(useAuth, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "AuthProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/types/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ApplicationStatus",
    ()=>ApplicationStatus,
    "AttendanceSection",
    ()=>AttendanceSection,
    "AttendanceStatus",
    ()=>AttendanceStatus,
    "Role",
    ()=>Role,
    "ScheduleType",
    ()=>ScheduleType
]);
var Role = /*#__PURE__*/ function(Role) {
    Role["STUDENT"] = "STUDENT";
    Role["STAFF"] = "STAFF";
    Role["TPO"] = "TPO";
    Role["ADMIN"] = "ADMIN";
    return Role;
}({});
var ApplicationStatus = /*#__PURE__*/ function(ApplicationStatus) {
    ApplicationStatus["APPLIED"] = "APPLIED";
    ApplicationStatus["SHORTLISTED"] = "SHORTLISTED";
    ApplicationStatus["REJECTED"] = "REJECTED";
    ApplicationStatus["PLACED"] = "PLACED";
    return ApplicationStatus;
}({});
var ScheduleType = /*#__PURE__*/ function(ScheduleType) {
    ScheduleType["BATCH"] = "BATCH";
    ScheduleType["BRANCH"] = "BRANCH";
    return ScheduleType;
}({});
var AttendanceSection = /*#__PURE__*/ function(AttendanceSection) {
    AttendanceSection["MORNING"] = "MORNING";
    AttendanceSection["AFTERNOON"] = "AFTERNOON";
    return AttendanceSection;
}({});
var AttendanceStatus = /*#__PURE__*/ function(AttendanceStatus) {
    AttendanceStatus["PRESENT"] = "PRESENT";
    AttendanceStatus["ABSENT"] = "ABSENT";
    return AttendanceStatus;
}({});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/api.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/js-cookie/dist/js.cookie.mjs [app-client] (ecmascript)");
;
;
const api = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].create({
    baseURL: ("TURBOPACK compile-time value", "/api") || 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json'
    }
});
// Request Interceptor: Attach Token
api.interceptors.request.use((config)=>{
    const token = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    // CSRF Token Injection
    const csrfToken = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('XSRF-TOKEN');
    if (csrfToken) {
        config.headers['X-XSRF-TOKEN'] = csrfToken;
    }
    return config;
}, (error)=>{
    return Promise.reject(error);
});
// Response Interceptor: Handle Errors
api.interceptors.response.use((response)=>response, (error)=>{
    // 🔒 Security Hardening: Handle Forced Password Change
    if (error.response?.status === 403 && error.response?.data?.code === 'PASSWORD_CHANGE_REQUIRED') {
        if (("TURBOPACK compile-time value", "object") !== 'undefined' && !window.location.pathname.includes('/change-password')) {
            window.location.href = '/change-password';
            // Return a pending promise to prevent further error propagation
            return new Promise(()=>{});
        }
    }
    if (error.response?.status === 401) {
        // Unauthorized - clear token and redirect to login
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].remove('token');
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].remove('user');
        if ("TURBOPACK compile-time truthy", 1) {
            localStorage.removeItem('user');
            if (!window.location.pathname.startsWith('/login')) {
                window.location.href = '/login';
                // Return a pending promise to prevent further error propagation
                // This stops the "Request failed with status code 401" from hitting the console/UI
                return new Promise(()=>{});
            }
        }
    }
    // Add network error handling
    if (!error.response) {
        console.error("Network error or server unavailable", error.message);
        error.response = {
            data: {
                error: "Unable to connect to server. Please check your connection and try again."
            }
        };
    }
    return Promise.reject(error);
});
const __TURBOPACK__default__export__ = api;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/contexts/PlacementContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PlacementProvider",
    ()=>PlacementProvider,
    "usePlacement",
    ()=>usePlacement
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$contexts$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/contexts/AuthContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/types/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const PlacementContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const usePlacement = ()=>{
    _s();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(PlacementContext);
    if (!context) {
        throw new Error('usePlacement must be used within a PlacementProvider');
    }
    return context;
};
_s(usePlacement, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
// Initial data — only questions are pre-seeded; students/placements come from API
const initialQuestions = [
    {
        id: "1",
        studentId: "2",
        studentName: "Jane Smith",
        question: "When is the next TCS drive?",
        answer: "Next week, keeping checking announcements.",
        answeredBy: "Staff Admin",
        createdAt: new Date().toISOString(),
        answeredAt: new Date().toISOString()
    }
];
const availableBatches = [
    "2022-2026",
    "2023-2027",
    "2024-2028",
    "2025-2029"
];
const PlacementProvider = ({ children })=>{
    _s1();
    const [students, setStudents] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [studentPagination, setStudentPagination] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        total: 0,
        page: 1,
        limit: 50,
        totalPages: 0
    });
    const [placements, setPlacements] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [placementPagination, setPlacementPagination] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        total: 0,
        page: 1,
        limit: 50,
        totalPages: 0
    });
    const [applications, setApplications] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [applicationPagination, setApplicationPagination] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        total: 0,
        page: 1,
        limit: 50,
        totalPages: 0
    });
    const [crtBatches, setCrtBatches] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [crtSchedules, setCrtSchedules] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [questions, setQuestions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialQuestions);
    const [currentBatch, setCurrentBatch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("2022-2026");
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [announcements, setAnnouncements] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const { token, user } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$contexts$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"])(); // Get token and user from AuthContext
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PlacementProvider.useEffect": ()=>{
            if (token) {
                fetchData();
            }
        }
    }["PlacementProvider.useEffect"], [
        token
    ]); // fetchData is stable via useCallback; eslint-disable-next-line is intentional here
    const fetchData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PlacementProvider.useCallback[fetchData]": async ()=>{
            try {
                const role = user?.role;
                if (role === 'ADMIN' || role === 'TPO' || role === 'STAFF') {
                    // --- ADMIN / STAFF / TPO VIEW ---
                    const [studentsRes, placementsRes, applicationsRes, crtRes, schedulesRes, statsRes] = await Promise.all([
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('/students').catch({
                            "PlacementProvider.useCallback[fetchData]": ()=>({
                                    data: {
                                        data: [],
                                        meta: null
                                    }
                                })
                        }["PlacementProvider.useCallback[fetchData]"]),
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('/placements').catch({
                            "PlacementProvider.useCallback[fetchData]": ()=>({
                                    data: {
                                        placements: [],
                                        meta: null
                                    }
                                })
                        }["PlacementProvider.useCallback[fetchData]"]),
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('/applications').catch({
                            "PlacementProvider.useCallback[fetchData]": ()=>({
                                    data: {
                                        applications: [],
                                        meta: null
                                    }
                                })
                        }["PlacementProvider.useCallback[fetchData]"]),
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('/crt/batch').catch({
                            "PlacementProvider.useCallback[fetchData]": ()=>({
                                    data: []
                                })
                        }["PlacementProvider.useCallback[fetchData]"]),
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('/crt/schedule').catch({
                            "PlacementProvider.useCallback[fetchData]": ()=>({
                                    data: []
                                })
                        }["PlacementProvider.useCallback[fetchData]"]),
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('/students/stats', {
                            params: {
                                batch: currentBatch
                            }
                        }).catch({
                            "PlacementProvider.useCallback[fetchData]": ()=>({
                                    data: null
                                })
                        }["PlacementProvider.useCallback[fetchData]"])
                    ]);
                    setStats(statsRes?.data);
                    // Assuming some recent changes have added announcements fetching here, but it wasn't there
                    // We'll fetch announcements if not already fetched
                    try {
                        const announcementsRes = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('/announcements');
                        const annData = announcementsRes?.data?.announcements || announcementsRes?.data || [];
                        setAnnouncements(Array.isArray(annData) ? annData : []);
                    } catch (annErr) {
                        console.warn("Failed to fetch announcements:", annErr);
                    }
                    setCrtBatches(crtRes?.data || []);
                    setCrtSchedules(schedulesRes?.data?.schedules || []);
                    // Pagination
                    if (studentsRes.data.meta) setStudentPagination(studentsRes.data.meta);
                    if (applicationsRes.data.meta) setApplicationPagination(applicationsRes.data.meta);
                    if (placementsRes.data.meta) setPlacementPagination(placementsRes.data.meta);
                    const rawStudents = Array.isArray(studentsRes.data?.students) ? studentsRes.data.students : Array.isArray(studentsRes.data) ? studentsRes.data : [];
                    const rawPlacements = Array.isArray(placementsRes.data?.placements) ? placementsRes.data.placements : Array.isArray(placementsRes.data) ? placementsRes.data : [];
                    const rawApplications = Array.isArray(applicationsRes.data?.applications) ? applicationsRes.data.applications : Array.isArray(applicationsRes.data) ? applicationsRes.data : [];
                    // Transform Placements
                    const placedStudentCompanies = {};
                    const mappedPlacements = (Array.isArray(rawPlacements) ? rawPlacements : []).map({
                        "PlacementProvider.useCallback[fetchData].mappedPlacements": (p)=>{
                            const studentId = p.user_id || p.student_id;
                            const companyName = p.company_name;
                            if (!placedStudentCompanies[studentId]) {
                                placedStudentCompanies[studentId] = [];
                            }
                            if (!placedStudentCompanies[studentId].includes(companyName)) {
                                placedStudentCompanies[studentId].push(companyName);
                            }
                            return {
                                id: p.id,
                                studentId: studentId,
                                company_name: companyName,
                                package: p.package,
                                year: p.year,
                                branch: p.branch,
                                studentName: p.name,
                                roll_number: p.roll_number,
                                cgpa: p.cgpa,
                                contact: p.contact,
                                status: p.status
                            };
                        }
                    }["PlacementProvider.useCallback[fetchData].mappedPlacements"]);
                    // Sync Applications with Placements
                    const placementSyncApps = [];
                    (Array.isArray(rawPlacements) ? rawPlacements : []).forEach({
                        "PlacementProvider.useCallback[fetchData]": (p)=>{
                            const hasApp = (Array.isArray(rawApplications) ? rawApplications : []).some({
                                "PlacementProvider.useCallback[fetchData].hasApp": (app)=>{
                                    const appAnnouncement = app.announcement;
                                    return app.student_id === p.student_id && (appAnnouncement?.company_name === p.company_name || app.company_name === p.company_name);
                                }
                            }["PlacementProvider.useCallback[fetchData].hasApp"]);
                            if (!hasApp) {
                                const student = (Array.isArray(rawStudents) ? rawStudents : []).find({
                                    "PlacementProvider.useCallback[fetchData].student": (s)=>s.id === p.user_id || s.profileId === p.student_id || s.id === p.student_id
                                }["PlacementProvider.useCallback[fetchData].student"]);
                                const studentBranch = student?.branch || p.branch || "Unknown";
                                void studentBranch; // used implicitly via the push below
                                placementSyncApps.push({
                                    id: `sync-${p.id}`,
                                    student_id: p.student_id,
                                    announcement_id: "sync",
                                    status: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ApplicationStatus"].PLACED,
                                    applied_at: p.placed_at || p.created_at || new Date().toISOString(),
                                    updated_at: new Date().toISOString(),
                                    is_deleted: false,
                                    announcement: {
                                        company_name: p.company_name,
                                        job_role: 'Placed'
                                    }
                                });
                            }
                        }
                    }["PlacementProvider.useCallback[fetchData]"]);
                    const syncedApplications = [
                        ...rawApplications,
                        ...placementSyncApps
                    ];
                    setApplications(syncedApplications);
                    // Build Shortlist Map
                    const shortlistMap = {};
                    if (syncedApplications.length > 0) {
                        syncedApplications.forEach({
                            "PlacementProvider.useCallback[fetchData]": (app)=>{
                                const appObj = app;
                                if (appObj.status === 'SHORTLISTED') {
                                    const sid = appObj.student_id;
                                    const ann = appObj.announcement;
                                    const company = ann?.company_name || ann?.company || 'Unknown';
                                    shortlistMap[sid] = shortlistMap[sid] || {};
                                    shortlistMap[sid][company] = (shortlistMap[sid][company] || 0) + 1;
                                }
                            }
                        }["PlacementProvider.useCallback[fetchData]"]);
                    }
                    // Map Students
                    const mappedStudents = (Array.isArray(rawStudents) ? rawStudents : []).map({
                        "PlacementProvider.useCallback[fetchData].mappedStudents": (s)=>{
                            const idStr = s.id;
                            const profileIdStr = s.profileId;
                            const shortlistObj = shortlistMap[idStr] || shortlistMap[profileIdStr] || {};
                            const shortlistCounts = Object.keys(shortlistObj).map({
                                "PlacementProvider.useCallback[fetchData].mappedStudents.shortlistCounts": (company)=>({
                                        company,
                                        count: shortlistObj[company]
                                    })
                            }["PlacementProvider.useCallback[fetchData].mappedStudents.shortlistCounts"]);
                            return {
                                id: idStr,
                                profileId: profileIdStr,
                                name: s.name,
                                email: s.email,
                                branch: s.branch,
                                year: s.year ? s.year.toString() : "0",
                                batch: s.batch,
                                cgpa: s.cgpa || 0,
                                status: placedStudentCompanies[idStr]?.length > 0 || placedStudentCompanies[profileIdStr]?.length > 0 ? "Placed" : "Unplaced",
                                placedCompanies: placedStudentCompanies[idStr] || placedStudentCompanies[profileIdStr] || [],
                                rollNumber: s.roll_no || s.rollNo || s.rollNumber,
                                skills: [],
                                certifications: [],
                                phone: s.phone,
                                shortlistCounts: shortlistCounts.length ? shortlistCounts : undefined,
                                is_crt: s.is_crt
                            };
                        }
                    }["PlacementProvider.useCallback[fetchData].mappedStudents"]);
                    setStudents(mappedStudents);
                    setPlacements(mappedPlacements);
                } else {
                    // --- STUDENT VIEW ---
                    const [crtRes, schedulesRes, myAppsRes, announcementsRes] = await Promise.all([
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('/crt/batch').catch({
                            "PlacementProvider.useCallback[fetchData]": ()=>({
                                    data: []
                                })
                        }["PlacementProvider.useCallback[fetchData]"]),
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('/crt/schedule').catch({
                            "PlacementProvider.useCallback[fetchData]": ()=>({
                                    data: []
                                })
                        }["PlacementProvider.useCallback[fetchData]"]),
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('/applications/my').catch({
                            "PlacementProvider.useCallback[fetchData]": ()=>({
                                    data: []
                                })
                        }["PlacementProvider.useCallback[fetchData]"]),
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('/announcements').catch({
                            "PlacementProvider.useCallback[fetchData]": ()=>({
                                    data: []
                                })
                        }["PlacementProvider.useCallback[fetchData]"])
                    ]);
                    setCrtBatches(crtRes?.data || []);
                    setCrtSchedules(schedulesRes?.data?.schedules || []);
                    const appsData = myAppsRes?.data?.applications || myAppsRes?.data || [];
                    setApplications(Array.isArray(appsData) ? appsData : []);
                    const annData = announcementsRes?.data?.announcements || announcementsRes?.data || [];
                    setAnnouncements(Array.isArray(annData) ? annData : []);
                    // Clear restricted data
                    setStudents([]);
                    setPlacements([]);
                    setStats(null);
                }
            } catch (error) {
                console.error("fetchData Error:", error);
            // toast.error("Failed to load dashboard data");
            } finally{
            // data loaded
            }
        }
    }["PlacementProvider.useCallback[fetchData]"], [
        user?.role,
        currentBatch
    ]);
    const setBatch = (batch)=>{
        setCurrentBatch(batch);
    };
    const addStudent = async (student)=>{
        // Mock add for now, or implement API call
        setStudents((prev)=>[
                ...prev,
                student
            ]);
    };
    const updateStudentStatus = (id, status)=>{
        setStudents((prev)=>prev.map((s)=>s.id === id ? {
                    ...s,
                    status
                } : s));
    };
    const updateStudentProfile = (id, updates)=>{
        setStudents((prev)=>prev.map((s)=>s.id === id ? {
                    ...s,
                    ...updates
                } : s));
    };
    const addPlacement = (placement)=>{
        setPlacements((prev)=>[
                ...prev,
                placement
            ]);
        if (placement.studentId) {
            updateStudentStatus(placement.studentId, 'Placed');
        }
    };
    const addCRTBatch = (batch)=>{
        setCrtBatches((prev)=>[
                ...prev,
                batch
            ]);
    };
    const getPaginatedStudents = async (page, limit, filters)=>{
        try {
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('/students', {
                params: {
                    page,
                    limit,
                    ...filters
                }
            });
            const { meta } = res.data;
            const rawStudents = res.data.data || res.data.students || [];
            // Re-use logic for mapping students (ideally this should be a helper)
            const mapped = rawStudents.map((s)=>({
                    id: s.id,
                    profileId: s.profileId,
                    name: s.name,
                    email: s.email,
                    branch: s.branch,
                    year: s.year ? s.year.toString() : "0",
                    batch: s.batch,
                    cgpa: s.cgpa || 0,
                    status: s.status,
                    rollNumber: s.roll_no || s.rollNo || s.rollNumber,
                    phone: s.phone,
                    is_crt: s.is_crt
                }));
            setStudents(mapped);
            if (meta) setStudentPagination(meta);
        } catch (error) {
            console.error("Failed to fetch paginated students", error);
        }
    };
    const getPaginatedPlacements = async (page, limit, filters)=>{
        try {
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('/placements', {
                params: {
                    page,
                    limit,
                    ...filters
                }
            });
            const rawPlacements = Array.isArray(res.data?.placements) ? res.data.placements : [];
            const meta = res.data?.meta;
            const mapped = rawPlacements.map((p)=>({
                    id: p.id,
                    studentId: p.user_id || p.student_id,
                    company_name: p.company_name,
                    package: p.package,
                    year: p.year,
                    branch: p.branch,
                    studentName: p.name,
                    roll_number: p.roll_number,
                    cgpa: p.cgpa,
                    contact: p.contact,
                    status: p.status
                }));
            setPlacements(mapped);
            if (meta) setPlacementPagination(meta);
        } catch (error) {
            console.error("Failed to fetch paginated placements", error);
        }
    };
    const getPaginatedApplications = async (page, limit, filters)=>{
        try {
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('/applications', {
                params: {
                    page,
                    limit,
                    ...filters
                }
            });
            const { applications: rawApps, meta } = res.data;
            setApplications(rawApps);
            setApplicationPagination(meta);
        } catch (error) {
            console.error("Failed to fetch paginated applications", error);
        }
    };
    const askQuestion = (text, studentId, studentName)=>{
        const newQ = {
            id: Date.now().toString(),
            studentId,
            studentName,
            question: text,
            createdAt: new Date().toISOString()
        };
        setQuestions((prev)=>[
                newQ,
                ...prev
            ]);
    };
    const answerQuestion = (questionId, answer, staffName)=>{
        setQuestions((prev)=>prev.map((q)=>q.id === questionId ? {
                    ...q,
                    answer,
                    answeredBy: staffName,
                    answeredAt: new Date().toISOString()
                } : q));
    };
    const deleteStudent = async (studentId)=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].delete(`/students/${studentId}`);
            setStudents((prev)=>prev.filter((s)=>s.id !== studentId && s.profileId !== studentId));
            // Also remove from placements
            setPlacements((prev)=>prev.filter((p)=>p.studentId !== studentId));
        } catch (error) {
            console.error("Failed to delete student", error);
            throw error;
        }
    };
    const bulkDeleteStudents = async (studentIds)=>{
        // ...
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].delete('/students/bulk', {
                data: {
                    studentIds
                }
            });
            // Refetch strict from server to ensure sync
            // Or optimistically update:
            const idsToRemove = new Set(studentIds);
            setStudents((prev)=>prev.filter((s)=>!idsToRemove.has(s.id)));
            // Note: Frontend students uses user.id as s.id based on my read of fetchData
            setPlacements((prev)=>prev.filter((p)=>!p.studentId || !idsToRemove.has(p.studentId)));
        } catch (error) {
            console.error("Failed to bulk delete", error);
            throw error;
        }
    };
    const getStatistics = async (filters)=>{
        try {
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('/students/stats', {
                params: filters
            });
            setStats(res.data);
        } catch (error) {
            console.error("Failed to fetch dashboard statistics", error);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PlacementContext.Provider, {
        value: {
            students,
            studentPagination,
            placements,
            placementPagination,
            applications,
            applicationPagination,
            crtBatches,
            crtSchedules,
            batches: availableBatches,
            currentBatch,
            questions,
            setBatch,
            addStudent,
            deleteStudent,
            bulkDeleteStudents,
            updateStudentStatus,
            updateStudentProfile,
            addPlacement,
            addCRTBatch,
            askQuestion,
            answerQuestion,
            refreshData: fetchData,
            getPaginatedStudents,
            getPaginatedPlacements,
            getPaginatedApplications,
            stats,
            announcements,
            getStatistics
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/contexts/PlacementContext.tsx",
        lineNumber: 446,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s1(PlacementProvider, "UjVSUPF5mhhA+JvnLZQq9hFLQ4c=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$contexts$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"]
    ];
});
_c = PlacementProvider;
var _c;
__turbopack_context__.k.register(_c, "PlacementProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/providers/QueryProvider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QueryProvider",
    ()=>QueryProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/query-core/build/modern/queryClient.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function QueryProvider({ children }) {
    _s();
    const [queryClient] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "QueryProvider.useState": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QueryClient"]({
                defaultOptions: {
                    queries: {
                        staleTime: 60 * 1000,
                        refetchOnWindowFocus: false,
                        retry: 1
                    }
                }
            })
    }["QueryProvider.useState"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QueryClientProvider"], {
        client: queryClient,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/providers/QueryProvider.tsx",
        lineNumber: 21,
        columnNumber: 9
    }, this);
}
_s(QueryProvider, "YZdiE8/gnVfewDhCtuVliGKRK0g=");
_c = QueryProvider;
var _c;
__turbopack_context__.k.register(_c, "QueryProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_0f2b1bb7._.js.map
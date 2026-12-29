import assert from "node:assert/strict"
import { afterEach, beforeEach, test } from "node:test"
import * as api from "../src/lib/admin-api.ts"

const realFetch = globalThis.fetch
const realNodeEnv = process.env.NODE_ENV
let calls

/** Stands in for the server, so no test touches the network. */
function reply(body, { status = 200, type = "application/json" } = {}) {
  globalThis.fetch = async (url, options) => {
    calls.push({ url, ...options })
    return new Response(typeof body === "string" ? body : JSON.stringify(body), {
      status,
      headers: { "content-type": type },
    })
  }
}

function openInBrowser(hostname) {
  const saved = new Map()
  globalThis.window = { location: { hostname } }
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key) => saved.get(key) ?? null,
      setItem: (key, value) => saved.set(key, value),
      removeItem: (key) => saved.delete(key),
    },
  })
}

beforeEach(() => {
  calls = []
  delete process.env.NEXT_PUBLIC_API_URL
  process.env.NODE_ENV = "production"
  reply({ data: {} })
})

afterEach(() => {
  delete globalThis.window
  delete globalThis.localStorage
  globalThis.fetch = realFetch
  if (realNodeEnv === undefined) delete process.env.NODE_ENV
  else process.env.NODE_ENV = realNodeEnv
})

test("the live site uses the live API and a local copy uses the local one", async () => {
  openInBrowser("www.iltizaamai.com.ng")
  await api.getAdminStats()
  openInBrowser("192.168.1.20")
  await api.getAdminStats()
  process.env.NODE_ENV = "development"
  openInBrowser("www.iltizaamai.com.ng")
  await api.getAdminStats()
  process.env.NEXT_PUBLIC_API_URL = "https://api.example.test"
  await api.getAdminStats()

  assert.deepEqual(
    calls.map((call) => new URL(call.url).origin),
    ["https://api.iltizaamai.com.ng", "http://localhost:5000", "http://localhost:5000", "https://api.example.test"]
  )
})

test("on iltizaam.com, calls that need the login go through the website itself", async () => {
  for (const host of ["iltizaam.com", "www.iltizaam.com"]) {
    calls = []
    openInBrowser(host)
    await api.loginAdmin("a@example.com", "test-password")
    await api.getAdminMe()
    await api.deleteCommunityPost("5")
    await api.requestPasswordCode("a@example.com")
    assert.deepEqual(
      calls.map((call) => call.url),
      ["/api/admin/login", "/api/admin/me", "/api/community/posts/5", "https://api.iltizaamai.com.ng/api/auth/forgot-password"]
    )
  }
  calls = []
  openInBrowser("iltizaam.com.example.test")
  await api.getAdminMe()
  assert.equal(calls[0].url, "https://api.iltizaamai.com.ng/api/admin/me")
})

test("the login travels in the cookie, and an old saved one is never sent and is removed", async () => {
  openInBrowser("localhost")
  localStorage.setItem("admin_token", "old-token")
  await api.getAdminMe()
  assert.equal(calls[0].credentials, "include")
  assert.equal(calls[0].headers["X-Iltizaam-Admin"], "1")
  assert.equal("Authorization" in calls[0].headers, false)
  api.forgetOldAdminLogin()
  assert.equal(localStorage.getItem("admin_token"), null)
})

test("replies work with or without the data wrapper", async () => {
  reply({ success: true, data: { name: "A" } })
  assert.deepEqual(await api.getAdminMe(), { name: "A" })
  reply({ name: "B" })
  assert.deepEqual(await api.getAdminMe(), { name: "B" })
})

test("a refused request keeps the server's message, status and code", async () => {
  reply({ error: { message: "Please sign in", code: "UNAUTHORIZED" } }, { status: 401 })
  await assert.rejects(api.getAdminMe(), (error) => {
    assert.ok(error instanceof api.ApiRequestError)
    assert.equal(error.message, "Please sign in")
    assert.equal(error.statusCode, 401)
    assert.equal(error.code, "UNAUTHORIZED")
    return true
  })
})

test("an error page that is not JSON still gives a readable message", async () => {
  reply("<h1>Bad gateway</h1>", { status: 502, type: "text/html" })
  await assert.rejects(api.getAdminMe(), { message: "Request failed (502). Try again.", statusCode: 502 })
})

test("a lost connection says the server cannot be reached", async () => {
  globalThis.fetch = async () => {
    throw new TypeError("Failed to fetch")
  }
  await assert.rejects(api.getAdminMe(), /Cannot reach the server/)
})

test("sign-in tidies the email and asks for a cookie instead of a token", async () => {
  reply({ data: { user: {} } })
  await api.loginAdmin("  Admin@Example.COM ", "test-password")
  assert.deepEqual(JSON.parse(calls[0].body), { email: "admin@example.com", password: "test-password", cookie: true })
})

test("list filters reach the server, including a filter set to false", async () => {
  await api.getUsers({ page: 2, limit: 20, search: "a & b" })
  await api.getAdminCommunityPosts({ isDeleted: false })
  await api.getUsers()
  const [users, posts, plain] = calls.map((call) => new URL(call.url))
  assert.equal(users.searchParams.get("page"), "2")
  assert.equal(users.searchParams.get("search"), "a & b")
  assert.equal(posts.searchParams.get("isDeleted"), "false")
  assert.equal(plain.search, "")
})

import assert from "node:assert/strict"
import { beforeEach, test } from "node:test"

const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)"
const ANDROID = "Mozilla/5.0 (Linux; Android 15; Pixel 9)"
const LAPTOP = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)"
const IOS_LISTING = "https://apps.apple.com/app/id123456789"
const PLAY_LISTING = "https://play.google.com/store/apps/details?id=example.app"

beforeEach(() => {
  delete process.env.NEXT_PUBLIC_IOS_APP_STORE_URL
  delete process.env.NEXT_PUBLIC_ANDROID_PLAY_STORE_URL
})

let loads = 0
/** The links are read when the file loads, so each test loads its own copy. */
const load = () => import(`../src/lib/store-links.ts?copy=${++loads}`)

test("no one is redirected before the store links are set", async () => {
  const links = await load()
  assert.equal(links.storeRedirectUrl(IPHONE), null)
  assert.equal(links.storeRedirectUrl(ANDROID), null)
  assert.equal(links.ANDROID_IS_PUBLIC, false)
  assert.match(links.ANDROID_PLAY_STORE_URL, /internaltest/)
})

test("each phone goes to its own store once the links are set", async () => {
  process.env.NEXT_PUBLIC_IOS_APP_STORE_URL = ` ${IOS_LISTING} `
  process.env.NEXT_PUBLIC_ANDROID_PLAY_STORE_URL = PLAY_LISTING
  const links = await load()
  assert.equal(links.storeRedirectUrl(IPHONE), IOS_LISTING)
  assert.equal(links.storeRedirectUrl(ANDROID), PLAY_LISTING)
  assert.equal(links.ANDROID_IS_PUBLIC, true)
})

test("computers and unknown devices stay on the download page", async () => {
  process.env.NEXT_PUBLIC_IOS_APP_STORE_URL = IOS_LISTING
  process.env.NEXT_PUBLIC_ANDROID_PLAY_STORE_URL = PLAY_LISTING
  const links = await load()
  assert.equal(links.storeRedirectUrl(LAPTOP), null)
  assert.equal(links.storeRedirectUrl(null), null)
})

test("the placeholder App Store link counts as not set", async () => {
  process.env.NEXT_PUBLIC_IOS_APP_STORE_URL = "https://apps.apple.com/app/iltizaam"
  const links = await load()
  assert.equal(links.resolveIosAppStoreUrl(), null)
})

"use client"

import { useState } from "react"
import { toast } from "sonner"
import { deleteCommunityPost, getAdminCommunityPosts, type AdminCommunityPost } from "@/lib/admin-api"
import { DataTable, FilterBar } from "../data-table"
import { formatDate, formatDateTime, type Tone } from "../format"
import { Icon } from "../icon"
import { Confirm, Popup, useLast } from "../overlay"
import { ErrorNote, Facts, Pill } from "../ui"
import { useLoad } from "../use-load"

function authorName(post: AdminCommunityPost): string {
  const user = typeof post.userId === "object" ? post.userId : undefined
  return user?.name || user?.displayName || "—"
}

function postStatus(post: AdminCommunityPost): { label: string; tone: Tone } {
  if (post.isDeleted) return { label: "Deleted", tone: "bad" }
  return post.isFlagged ? { label: "Flagged", tone: "warn" } : { label: "Visible", tone: "good" }
}

export function CommunityPosts() {
  const [page, setPage] = useState(1)
  const [show, setShow] = useState("all")
  const [opened, setOpened] = useState<AdminCommunityPost | null>(null)
  const [deleting, setDeleting] = useState(false)
  const post = useLast(opened)
  const { data, error, loading, reload } = useLoad(`${page}|${show}`, () =>
    getAdminCommunityPosts({ page, limit: 20, isDeleted: show === "all" ? undefined : show === "deleted" })
  )

  return (
    <div className="-mx-5 -mb-5 sm:-mx-6 sm:-mb-6">
      <div className="pb-5">
        <FilterBar
          filters={[
            {
              label: "Show",
              value: show,
              onChange: (value) => {
                setPage(1)
                setShow(value)
              },
              options: [["all", "All posts"], ["visible", "Visible only"], ["deleted", "Deleted only"]],
            },
          ]}
        />
      </div>
      {error ? (
        <ErrorNote onRetry={reload} className="mx-5 mb-5 sm:mx-6 sm:mb-6">
          {error}
        </ErrorNote>
      ) : (
        <DataTable
          label="Posts"
          rows={data?.items ?? []}
          rowKey={(row) => row._id}
          onOpen={setOpened}
          columns={[
            { head: "Post", cell: (row) => <span className="line-clamp-2 break-words">{row.title || row.content}</span> },
            { head: "Author", cell: authorName },
            { head: "Posted", cell: (row) => formatDate(row.createdAt), className: "whitespace-nowrap text-muted-foreground" },
            { head: "Likes", cell: (row) => row.likes ?? 0, className: "tabular-nums" },
            { head: "Status", cell: (row) => <Pill tone={postStatus(row).tone}>{postStatus(row).label}</Pill> },
          ]}
          loading={loading}
          empty="No posts found."
          emptyIcon="chat"
          pager={{ page, totalPages: data?.pagination?.totalPages ?? 1, onChange: setPage }}
        />
      )}

      <Popup
        kind="drawer"
        open={opened !== null}
        onClose={() => setOpened(null)}
        title={post?.title || "Post"}
        footer={
          post &&
          !post.isDeleted && (
            <button type="button" className="btn btn-danger-soft" onClick={() => setDeleting(true)}>
              <Icon name="trash" />
              Delete post
            </button>
          )
        }
      >
        {post && (
          <div className="space-y-6">
            <p className="whitespace-pre-wrap break-words">{post.content}</p>
            <Facts
              items={[
                ["Author", authorName(post)],
                ["Posted", formatDateTime(post.createdAt)],
                ["Likes", post.likes ?? 0],
                ["Status", <Pill key="status" tone={postStatus(post).tone}>{postStatus(post).label}</Pill>],
                ["Post ID", <span key="id" className="break-all font-mono text-xs font-normal">{post._id}</span>],
              ]}
            />
          </div>
        )}
      </Popup>

      <Confirm
        open={deleting}
        onClose={() => setDeleting(false)}
        title="Delete this post?"
        confirmLabel="Delete post"
        busyLabel="Deleting…"
        danger
        onConfirm={async () => {
          if (!post) return
          await deleteCommunityPost(post._id)
          setOpened(null)
          toast.success("The post was deleted.")
          reload()
        }}
      >
        <p>It disappears for everyone. Only support can bring it back.</p>
      </Confirm>
    </div>
  )
}

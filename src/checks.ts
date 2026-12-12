export const labels = {
  ok: 'Reachable',
  redirect: 'Redirected',
  missing: 'Page missing',
  review: 'Review content',
  unknown: 'Inconclusive',
}
export type Check = {
  code: number
  webReview?: boolean
  checked: string
  status: keyof typeof labels
  destination?: string
  lastSuccess?: string
}

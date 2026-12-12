import type { School } from './records.ts'

export default function Status({ s }: { s: School }) {
  return (
    <span
      className={
        s.change === 'Operating'
          ? 'status operating'
          : s.change === 'IPEDS 2024'
            ? 'status federal'
            : 'status'
      }
    >
      {s.change}
      {s.end ? ' ' + s.end : ''}
    </span>
  )
}

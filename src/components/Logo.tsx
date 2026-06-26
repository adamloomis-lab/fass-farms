import { Link } from 'wouter'

// Fass Farms oval "Premium Beef" emblem. It's a dark badge on transparent bg,
// so it reads cleanly on the parchment canvas at any size.
export default function Logo({ className = '' }: { readonly className?: string }) {
  return (
    <Link href="/" aria-label="Fass Farms LLC — home" className={`inline-flex items-center ${className}`}>
      <img
        src="/images/logo-fass-farms.png"
        alt="Fass Farms LLC"
        width={300}
        height={200}
        className="h-full w-auto"
      />
    </Link>
  )
}

import Image from "next/image";

export function Mark({
  className = "h-10 w-auto",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/logo.png"
      alt="Dilek Arts"
      width={800}
      height={267}
      priority={priority}
      className={className}
    />
  );
}

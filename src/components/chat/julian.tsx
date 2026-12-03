import julianPhoto from "@/assets/julian.png";

// Julian, the snowman who answers questions about the trip. The photo is a
// 256px round cut (transparent corners) of Images/Julian_Snowman_logo.png.
export function Julian({ className }: { className?: string }) {
  return (
    <img
      src={julianPhoto}
      alt="Julian the snowman"
      width={256}
      height={256}
      draggable={false}
      className={`rounded-full object-cover ${className ?? ""}`}
    />
  );
}

/** The TabPeace mark for generated icons: orange square, two rounded lines. */
export function LogoMark({
  size,
  radius,
  border,
}: {
  size: number;
  radius: number;
  border: number;
}) {
  const bar = Math.round(size * 0.09);
  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        gap: Math.round(size * 0.14),
        paddingLeft: Math.round(size * 0.22),
        background: "#FF6600",
        border: `${border}px solid #1C1B17`,
        borderRadius: radius,
      }}
    >
      <div
        style={{
          width: Math.round(size * 0.56),
          height: bar,
          background: "#1C1B17",
          borderRadius: bar,
        }}
      />
      <div
        style={{
          width: Math.round(size * 0.36),
          height: bar,
          background: "#1C1B17",
          borderRadius: bar,
        }}
      />
    </div>
  );
}

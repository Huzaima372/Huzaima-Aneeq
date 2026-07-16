export default function Logo({ size = 40 }) {
  return (
    <img
      src="/profile/logo-mark.png"
      alt="Huzaima Aneeq logo"
      width={size}
      height={size}
      className="rounded-full"
      style={{ height: size, width: size, objectFit: 'cover' }}
      draggable={false}
    />
  );
}

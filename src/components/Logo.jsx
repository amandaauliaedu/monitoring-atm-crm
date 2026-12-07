// Logo ATM (public/logo.svg). Rasio gambar 2:3, jadi `size` dipakai sebagai tinggi.
export default function Logo({ size = 40, className = '' }) {
  return <img src="/logo.svg" alt="Monitoring ATM & CRM" height={size} width={Math.round((size * 2) / 3)} style={{ height: size, width: 'auto' }} className={`object-contain ${className}`} />;
}
